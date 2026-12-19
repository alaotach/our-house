/**
 * Real-time planar mirror system for Three.js scenes.
 * Uses a WebGLRenderTarget + virtual reflected PerspectiveCamera + oblique near-plane clipping
 * so walls or backing geometry behind the mirror never occlude the reflection.
 */

export function createMirrorSystem(THREE) {
  const {
    Mesh,
    PlaneGeometry,
    ShaderMaterial,
    WebGLRenderTarget,
    PerspectiveCamera,
    Matrix4,
    Vector3,
    Vector4,
    Plane,
    LinearFilter,
    Color,
  } = THREE;

  const mirrors = [];

  // Scratch math objects (reused every frame to avoid GC churn)
  const mirrorWorldPos = new Vector3();
  const cameraWorldPos = new Vector3();
  const rotationMatrix = new Matrix4();
  const normal = new Vector3();
  const view = new Vector3();
  const lookAtPosition = new Vector3();
  const clipPlane = new Vector4();
  const target = new Vector3();
  const q = new Vector4();
  const reflectorPlane = new Plane();
  const virtualCamera = new PerspectiveCamera();

  const mirrorShader = {
    vertexShader: /* glsl */ `
      uniform mat4 textureMatrix;
      varying vec4 vProjUv;
      varying vec2 vLocalUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;

      void main() {
        vLocalUv = uv;
        vProjUv = textureMatrix * vec4(position, 1.0);
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPos = worldPos.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D tDiffuse;
      uniform vec3 tintColor;
      uniform float reflectivity;
      uniform float isCircle;
      varying vec4 vProjUv;
      varying vec2 vLocalUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;

      void main() {
        vec2 centered = vLocalUv * 2.0 - 1.0;
        if (isCircle > 0.5 && dot(centered, centered) > 1.0) {
          discard;
        }

        vec4 proj = vProjUv;
        vec2 sampleUv = proj.xy / max(0.0001, proj.w);
        vec3 refl = texture2D(tDiffuse, clamp(sampleUv, 0.001, 0.999)).rgb;

        // Subtle glass tint & Fresnel highlight
        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        float fresnel = pow(1.0 - max(0.0, dot(viewDir, normalize(vWorldNormal))), 3.0);

        // Soft beveled edge sheen
        float edgeDist = isCircle > 0.5 ? length(centered) : max(abs(centered.x), abs(centered.y));
        float bevel = smoothstep(0.86, 1.0, edgeDist);

        // Diagonal subtle glass glare band
        float glare = smoothstep(0.18, 0.0, abs((centered.x * 0.72 + centered.y * 0.68) - 0.12)) * 0.045;

        vec3 glass = mix(refl, tintColor, 1.0 - reflectivity);
        glass += vec3(0.95, 0.96, 1.0) * (fresnel * 0.12 + glare);
        glass = mix(glass, tintColor * 0.72, bevel * 0.35);

        gl_FragColor = vec4(glass, 1.0);
      }
    `,
  };

  /**
   * Create a planar mirror mesh facing local +Z.
   */
  function addMirror(parent, opts = {}) {
    const {
      width = 1.4,
      height = 1.4,
      circle = false,
      x = 0,
      y = 0,
      z = 0,
      rotY = 0,
      res = 512,
      tint = 0xdbe6ef,
      reflectivity = 0.9,
      clipBias = 0.003,
    } = opts;

    const rtW = Math.round(res);
    const rtH = Math.round(res * (height / width));
    const renderTarget = new WebGLRenderTarget(
      Math.max(128, Math.min(1024, rtW)),
      Math.max(128, Math.min(1024, rtH)),
      {
        minFilter: LinearFilter,
        magFilter: LinearFilter,
        depthBuffer: true,
      }
    );

    const textureMatrix = new Matrix4();
    const geom = new PlaneGeometry(width, height, 1, 1);
    const mat = new ShaderMaterial({
      name: 'PlanarMirrorMaterial',
      uniforms: {
        tDiffuse: { value: renderTarget.texture },
        textureMatrix: { value: textureMatrix },
        tintColor: { value: new Color(tint) },
        reflectivity: { value: reflectivity },
        isCircle: { value: circle ? 1.0 : 0.0 },
      },
      vertexShader: mirrorShader.vertexShader,
      fragmentShader: mirrorShader.fragmentShader,
    });

    const mesh = new Mesh(geom, mat);
    mesh.position.set(x, y, z);
    mesh.rotation.y = rotY;
    mesh.name = circle ? 'VanityMirror' : 'DressingMirror';
    parent.add(mesh);

    const entry = {
      mesh,
      renderTarget,
      textureMatrix,
      clipBias,
    };
    mirrors.push(entry);
    return entry;
  }

  /**
   * Remove & dispose mirrors no longer attached to the active room root.
   */
  function clear() {
    while (mirrors.length) {
      const m = mirrors.pop();
      m.mesh.removeFromParent();
      m.mesh.geometry.dispose();
      m.mesh.material.dispose();
      m.renderTarget.dispose();
    }
  }

  /**
   * Render all visible mirrors belonging to the current scene.
   */
  function render(renderer, scene, camera) {
    if (!mirrors.length || renderer.cpu) return;

    camera.updateMatrixWorld();
    cameraWorldPos.setFromMatrixPosition(camera.matrixWorld);

    const prevRenderTarget = renderer.getRenderTarget();
    const prevXrEnabled = renderer.xr?.enabled;
    const prevShadowAutoUpdate = renderer.shadowMap?.autoUpdate;
    if (renderer.xr) renderer.xr.enabled = false;
    if (renderer.shadowMap) renderer.shadowMap.autoUpdate = false;

    for (const entry of mirrors) {
      const { mesh, renderTarget, textureMatrix, clipBias } = entry;
      if (!mesh.parent || !mesh.visible) continue;
      let anc = mesh.parent;
      while (anc && anc !== scene) anc = anc.parent;
      if (anc !== scene) continue;

      mesh.updateMatrixWorld();
      mirrorWorldPos.setFromMatrixPosition(mesh.matrixWorld);

      rotationMatrix.extractRotation(mesh.matrixWorld);
      normal.set(0, 0, 1).applyMatrix4(rotationMatrix).normalize();

      view.subVectors(mirrorWorldPos, cameraWorldPos);
      // Skip if camera is behind mirror plane
      if (view.dot(normal) > 0) continue;

      view.reflect(normal).negate().add(mirrorWorldPos);

      rotationMatrix.extractRotation(camera.matrixWorld);
      lookAtPosition.set(0, 0, -1).applyMatrix4(rotationMatrix).add(cameraWorldPos);

      target.subVectors(mirrorWorldPos, lookAtPosition);
      target.reflect(normal).negate().add(mirrorWorldPos);

      virtualCamera.position.copy(view);
      virtualCamera.up.set(0, 1, 0).applyMatrix4(rotationMatrix).reflect(normal);
      virtualCamera.lookAt(target);

      virtualCamera.far = camera.far;
      virtualCamera.near = camera.near;
      virtualCamera.fov = camera.fov;
      virtualCamera.aspect = camera.aspect;
      virtualCamera.updateMatrixWorld();
      virtualCamera.projectionMatrix.copy(camera.projectionMatrix);

      // Build projective texture matrix (bias * P * V_inv * M)
      textureMatrix.set(
        0.5, 0.0, 0.0, 0.5,
        0.0, 0.5, 0.0, 0.5,
        0.0, 0.0, 0.5, 0.5,
        0.0, 0.0, 0.0, 1.0
      );
      textureMatrix.multiply(virtualCamera.projectionMatrix);
      textureMatrix.multiply(virtualCamera.matrixWorldInverse);
      textureMatrix.multiply(mesh.matrixWorld);

      // Oblique near-plane clipping (Lengyel's method)
      reflectorPlane.setFromNormalAndCoplanarPoint(normal, mirrorWorldPos);
      reflectorPlane.applyMatrix4(virtualCamera.matrixWorldInverse);

      clipPlane.set(
        reflectorPlane.normal.x,
        reflectorPlane.normal.y,
        reflectorPlane.normal.z,
        reflectorPlane.constant
      );

      const projectionMatrix = virtualCamera.projectionMatrix;
      q.x = (Math.sign(clipPlane.x) + projectionMatrix.elements[8]) / projectionMatrix.elements[0];
      q.y = (Math.sign(clipPlane.y) + projectionMatrix.elements[9]) / projectionMatrix.elements[5];
      q.z = -1.0;
      q.w = (1.0 + projectionMatrix.elements[10]) / projectionMatrix.elements[14];

      clipPlane.multiplyScalar(2.0 / clipPlane.dot(q));
      projectionMatrix.elements[2] = clipPlane.x;
      projectionMatrix.elements[6] = clipPlane.y;
      projectionMatrix.elements[10] = clipPlane.z + 1.0 - clipBias;
      projectionMatrix.elements[14] = clipPlane.w;

      // Hide all mirror meshes during reflection pass
      for (const other of mirrors) other.mesh.visible = false;

      renderer.setRenderTarget(renderTarget);
      renderer.state.buffers.depth.setMask(true);
      renderer.clear();
      renderer.render(scene, virtualCamera);

      // Restore visibility
      for (const other of mirrors) other.mesh.visible = true;
    }

    if (renderer.xr) renderer.xr.enabled = prevXrEnabled;
    if (renderer.shadowMap) renderer.shadowMap.autoUpdate = prevShadowAutoUpdate;
    renderer.setRenderTarget(prevRenderTarget);
  }

  return { addMirror, clear, render, mirrors };
}
