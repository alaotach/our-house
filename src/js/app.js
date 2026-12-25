import {lift} from './downs.js';
import {passable,area} from './land.js';
import {ride} from './riding.js';
import {christmas} from './christmas.js';
import {arborSeat,pathX} from './wisteria.js';
import {activity,titles,decorate,readLetter} from './homeLife.js';
import {together} from './together.js';
import {controls,weather} from './play.js';
import {bedroomTV,bedtime,kitchenHug} from './evening.js';
import {kitchenMeals} from './cooking.js';
import {buildValley,elevation} from './valley.js';
import {chaiStation} from './chai.js';
import {createMagnet} from './magnet.js';
import {createCloset,accessories,shoeColor} from './closet.js';
import {createPantry} from './pantry.js';
import {reach} from './choreography.js';
import { createDuet } from "./duet.js";
import { createStride } from "./motion.js";
import { createStage } from "./choreography.js";
import { bindLook } from "./look.js";
import { stopBirthdaySong } from "./sounds.js";
import { createMirrorSystem } from "./mirror.js";
import { openAsciiBouquet } from "./bouquet.js";
import { openLanguageOfLove } from "./languageOfLove.js";
import { openButterflyEffect } from "./butterflyEffect.js";
import { openGiftExperience } from "./giftsCollection.js";
import { HER_OUTFITS, ARYAN_OUTFITS, applyOutfit } from "./outfits.js";
import { buildStyledDoor } from "./doors.js";
import { buildRainShower } from "./bath.js";
import { createMinimap } from "./minimap.js";
import { createCoupleMomentsBar } from "./moments.js";
import { playMomentSound, playBathFill, setShowerSound, setMomentsMuted, playHappyBirthday, playBlowCandles, playCakeSlice, playBite, playConfettiPop, playApplause, playSparkle, playTwirl } from "./sounds.js";
import { createBirthdayController, buildBirthdayCorner, createBirthdayBar, spawnConfetti } from "./birthday.js";
import { openBtsConcert } from "./concert.js";
const __bdayCtrl = createBirthdayController();
export function startOurHouse() {
(()=>{/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Mc="170";var Sf=0,dh=1,wf=2;var xu=1,Tf=2,xi=3,Gi=0,an=1,kn=2,Vi=0,Zs=1,Ro=2,ph=3,mh=4,Ef=5,fs=100,Af=101,Cf=102,Rf=103,If=104,Pf=200,Lf=201,Df=202,Uf=203,ja=204,Qa=205,Nf=206,Ff=207,Of=208,Bf=209,zf=210,kf=211,Vf=212,Hf=213,Gf=214,tl=0,el=1,nl=2,js=3,il=4,sl=5,rl=6,ol=7,bc=0,Wf=1,Xf=2,Hi=0,qf=1,Yf=2,Zf=3,Jf=4,$f=5,Kf=6,jf=7;var _u=300,Qs=301,tr=302,al=303,ll=304,ea=306,cl=1e3,ms=1001,hl=1002,Hn=1003,Qf=1004;var to=1005;var ti=1006,_a=1007;var gs=1008;var Mi=1009,vu=1010,yu=1011,Pr=1012,Sc=1013,xs=1014,_i=1015,Fr=1016,wc=1017,Tc=1018,er=1020,Mu=35902,bu=1021,Su=1022,Vn=1023,wu=1024,Tu=1025,Js=1026,nr=1027,Eu=1028,Ec=1029,Au=1030,Ac=1031;var Cc=1033,wo=33776,To=33777,Eo=33778,Ao=33779,ul=35840,fl=35841,dl=35842,pl=35843,ml=36196,gl=37492,xl=37496,_l=37808,vl=37809,yl=37810,Ml=37811,bl=37812,Sl=37813,wl=37814,Tl=37815,El=37816,Al=37817,Cl=37818,Rl=37819,Il=37820,Pl=37821,Co=36492,Ll=36494,Dl=36495,Cu=36283,Ul=36284,Nl=36285,Fl=36286;var Io=2300,Ol=2301,va=2302,gh=2400,xh=2401,_h=2402;var td=3200,ed=3201;var Ru=0,nd=1,ki="",rn="srgb",ar="srgb-linear",na="linear",fe="srgb";var Ds=7680;var vh=519,id=512,sd=513,rd=514,Iu=515,od=516,ad=517,ld=518,cd=519,yh=35044;var Mh="300 es",vi=2e3,Po=2001,Wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ya=Math.PI/180,Bl=180/Math.PI;function Or(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ye[i&255]+Ye[i>>8&255]+Ye[i>>16&255]+Ye[i>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[n&255]+Ye[n>>8&255]+Ye[n>>16&255]+Ye[n>>24&255]).toLowerCase()}function ke(i,t,e){return Math.max(t,Math.min(e,i))}function hd(i,t){return(i%t+t)%t}function Ma(i,t,e){return(1-e)*i+e*t}function Mr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function sn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Dt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],_=n[8],y=s[0],m=s[3],p=s[6],C=s[1],E=s[4],M=s[7],z=s[2],D=s[5],w=s[8];return r[0]=o*y+a*C+l*z,r[3]=o*m+a*E+l*D,r[6]=o*p+a*M+l*w,r[1]=c*y+u*C+h*z,r[4]=c*m+u*E+h*D,r[7]=c*p+u*M+h*w,r[2]=d*y+f*C+_*z,r[5]=d*m+f*E+_*D,r[8]=d*p+f*M+_*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,_=e*h+n*d+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/_;return t[0]=h*y,t[1]=(s*c-u*n)*y,t[2]=(a*n-s*o)*y,t[3]=d*y,t[4]=(u*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=f*y,t[7]=(n*l-c*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ba.makeScale(t,e)),this}rotate(t){return this.premultiply(ba.makeRotation(-t)),this}translate(t,e){return this.premultiply(ba.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ba=new Vt;function Pu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Lo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ud(){let i=Lo("canvas");return i.style.display="block",i}var bh={};function Er(i){i in bh||(bh[i]=!0,console.warn(i))}function fd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function dd(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function pd(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var re={enabled:!0,workingColorSpace:ar,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===fe&&(i.r=yi(i.r),i.g=yi(i.g),i.b=yi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===fe&&(i.r=$s(i.r),i.g=$s(i.g),i.b=$s(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ki?na:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $s(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Sh=[.64,.33,.3,.6,.15,.06],wh=[.2126,.7152,.0722],Th=[.3127,.329],Eh=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ah=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);re.define({[ar]:{primaries:Sh,whitePoint:Th,transfer:na,toXYZ:Eh,fromXYZ:Ah,luminanceCoefficients:wh,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:Sh,whitePoint:Th,transfer:fe,toXYZ:Eh,fromXYZ:Ah,luminanceCoefficients:wh,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}});var Us,zl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Us===void 0&&(Us=Lo("canvas")),Us.width=t.width,Us.height=t.height;let n=Us.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Us}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Lo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=yi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(yi(e[n]/255)*255):e[n]=yi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},md=0,Do=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=Or(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Sa(s[o].image)):r.push(Sa(s[o]))}else r=Sa(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Sa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var gd=0,xn=class i extends Wi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ms,s=ms,r=ti,o=gs,a=Vn,l=Mi,c=i.DEFAULT_ANISOTROPY,u=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=Or(),this.name="",this.source=new Do(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_u)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case cl:t.x=t.x-Math.floor(t.x);break;case ms:t.x=t.x<0?0:1;break;case hl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case cl:t.y=t.y-Math.floor(t.y);break;case ms:t.y=t.y<0?0:1;break;case hl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=_u;xn.DEFAULT_ANISOTROPY=1;var Ce=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],_=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-y)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+y)<.1&&Math.abs(_+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,M=(f+1)/2,z=(p+1)/2,D=(u+d)/4,w=(h+y)/4,N=(_+m)/4;return E>M&&E>z?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=D/n,r=w/n):M>z?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=D/s,r=N/s):z<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(z),n=w/r,s=N/r),this.set(n,s,r,e),this}let C=Math.sqrt((m-_)*(m-_)+(h-y)*(h-y)+(d-u)*(d-u));return Math.abs(C)<.001&&(C=1),this.x=(m-_)/C,this.y=(h-y)/C,this.z=(d-u)/C,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kl=class extends Wi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ti,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new xn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Do(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},bi=class extends kl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Uo=class extends xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vl=class extends xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],_=r[o+2],y=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=_,t[e+3]=y;return}if(h!==y||l!==d||c!==f||u!==_){let m=1-a,p=l*d+c*f+u*_+h*y,C=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){let z=Math.sqrt(E),D=Math.atan2(z,p*C);m=Math.sin(m*D)/z,a=Math.sin(a*D)/z}let M=a*C;if(l=l*m+d*M,c=c*m+f*M,u=u*m+_*M,h=h*m+y*M,m===1-a){let z=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=z,c*=z,u*=z,h*=z}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],_=r[o+3];return t[e]=a*_+u*h+l*f-c*d,t[e+1]=l*_+u*d+c*h-a*f,t[e+2]=c*_+u*f+a*d-l*h,t[e+3]=u*_-a*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),f=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*_,this._y=c*f*h-d*u*_,this._z=c*u*_+d*f*h,this._w=c*u*h-d*f*_;break;case"YXZ":this._x=d*u*h+c*f*_,this._y=c*f*h-d*u*_,this._z=c*u*_-d*f*h,this._w=c*u*h+d*f*_;break;case"ZXY":this._x=d*u*h-c*f*_,this._y=c*f*h+d*u*_,this._z=c*u*_+d*f*h,this._w=c*u*h-d*f*_;break;case"ZYX":this._x=d*u*h-c*f*_,this._y=c*f*h+d*u*_,this._z=c*u*_-d*f*h,this._w=c*u*h+d*f*_;break;case"YZX":this._x=d*u*h+c*f*_,this._y=c*f*h+d*u*_,this._z=c*u*_-d*f*h,this._w=c*u*h-d*f*_;break;case"XZY":this._x=d*u*h-c*f*_,this._y=c*f*h-d*u*_,this._z=c*u*_+d*f*h,this._w=c*u*h+d*f*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ke(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ch.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ch.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return wa.copy(this).projectOnVector(t),this.sub(wa)}reflect(t){return this.sub(wa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wa=new V,Ch=new Xi,_s=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Fn):Fn.fromBufferAttribute(r,o),Fn.applyMatrix4(t.matrixWorld),this.expandByPoint(Fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),eo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),eo.copy(n.boundingBox)),eo.applyMatrix4(t.matrixWorld),this.union(eo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Fn),Fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(br),no.subVectors(this.max,br),Ns.subVectors(t.a,br),Fs.subVectors(t.b,br),Os.subVectors(t.c,br),Ui.subVectors(Fs,Ns),Ni.subVectors(Os,Fs),rs.subVectors(Ns,Os);let e=[0,-Ui.z,Ui.y,0,-Ni.z,Ni.y,0,-rs.z,rs.y,Ui.z,0,-Ui.x,Ni.z,0,-Ni.x,rs.z,0,-rs.x,-Ui.y,Ui.x,0,-Ni.y,Ni.x,0,-rs.y,rs.x,0];return!Ta(e,Ns,Fs,Os,no)||(e=[1,0,0,0,1,0,0,0,1],!Ta(e,Ns,Fs,Os,no))?!1:(io.crossVectors(Ui,Ni),e=[io.x,io.y,io.z],Ta(e,Ns,Fs,Os,no))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},fi=[new V,new V,new V,new V,new V,new V,new V,new V],Fn=new V,eo=new _s,Ns=new V,Fs=new V,Os=new V,Ui=new V,Ni=new V,rs=new V,br=new V,no=new V,io=new V,os=new V;function Ta(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){os.fromArray(i,r);let a=s.x*Math.abs(os.x)+s.y*Math.abs(os.y)+s.z*Math.abs(os.z),l=t.dot(os),c=e.dot(os),u=n.dot(os);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var xd=new _s,Sr=new V,Ea=new V,Lr=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):xd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Sr.subVectors(t,this.center);let e=Sr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Sr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ea.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Sr.copy(t.center).add(Ea)),this.expandByPoint(Sr.copy(t.center).sub(Ea))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},di=new V,Aa=new V,so=new V,Fi=new V,Ca=new V,ro=new V,Ra=new V,No=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(di.copy(this.origin).addScaledVector(this.direction,e),di.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Aa.copy(t).add(e).multiplyScalar(.5),so.copy(e).sub(t).normalize(),Fi.copy(this.origin).sub(Aa);let r=t.distanceTo(e)*.5,o=-this.direction.dot(so),a=Fi.dot(this.direction),l=-Fi.dot(so),c=Fi.lengthSq(),u=Math.abs(1-o*o),h,d,f,_;if(u>0)if(h=o*l-a,d=o*a-l,_=r*u,h>=0)if(d>=-_)if(d<=_){let y=1/u;h*=y,d*=y,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-_?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=_?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Aa).addScaledVector(so,d),f}intersectSphere(t,e){di.subVectors(t.center,this.origin);let n=di.dot(this.direction),s=di.dot(di)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,di)!==null}intersectTriangle(t,e,n,s,r){Ca.subVectors(e,t),ro.subVectors(n,t),Ra.crossVectors(Ca,ro);let o=this.direction.dot(Ra),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Fi.subVectors(this.origin,t);let l=a*this.direction.dot(ro.crossVectors(Fi,ro));if(l<0)return null;let c=a*this.direction.dot(Ca.cross(Fi));if(c<0||l+c>o)return null;let u=-a*Fi.dot(Ra);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ye=class i{constructor(t,e,n,s,r,o,a,l,c,u,h,d,f,_,y,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,h,d,f,_,y,m)}set(t,e,n,s,r,o,a,l,c,u,h,d,f,_,y,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=_,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Bs.setFromMatrixColumn(t,0).length(),r=1/Bs.setFromMatrixColumn(t,1).length(),o=1/Bs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=o*u,f=o*h,_=a*u,y=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+_*c,e[5]=d-y*c,e[9]=-a*l,e[2]=y-d*c,e[6]=_+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*u,f=l*h,_=c*u,y=c*h;e[0]=d+y*a,e[4]=_*a-f,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=f*a-_,e[6]=y+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*u,f=l*h,_=c*u,y=c*h;e[0]=d-y*a,e[4]=-o*h,e[8]=_+f*a,e[1]=f+_*a,e[5]=o*u,e[9]=y-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*u,f=o*h,_=a*u,y=a*h;e[0]=l*u,e[4]=_*c-f,e[8]=d*c+y,e[1]=l*h,e[5]=y*c+d,e[9]=f*c-_,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,_=a*l,y=a*c;e[0]=l*u,e[4]=y-d*h,e[8]=_*h+f,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*h+_,e[10]=d-y*h}else if(t.order==="XZY"){let d=o*l,f=o*c,_=a*l,y=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+y,e[5]=o*u,e[9]=f*h-_,e[2]=_*h-f,e[6]=a*u,e[10]=y*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_d,t,vd)}lookAt(t,e,n){let s=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),Oi.crossVectors(n,pn),Oi.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),Oi.crossVectors(n,pn)),Oi.normalize(),oo.crossVectors(pn,Oi),s[0]=Oi.x,s[4]=oo.x,s[8]=pn.x,s[1]=Oi.y,s[5]=oo.y,s[9]=pn.y,s[2]=Oi.z,s[6]=oo.z,s[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],_=n[2],y=n[6],m=n[10],p=n[14],C=n[3],E=n[7],M=n[11],z=n[15],D=s[0],w=s[4],N=s[8],g=s[12],x=s[1],A=s[5],F=s[9],R=s[13],L=s[2],O=s[6],P=s[10],k=s[14],v=s[3],T=s[7],U=s[11],Z=s[15];return r[0]=o*D+a*x+l*L+c*v,r[4]=o*w+a*A+l*O+c*T,r[8]=o*N+a*F+l*P+c*U,r[12]=o*g+a*R+l*k+c*Z,r[1]=u*D+h*x+d*L+f*v,r[5]=u*w+h*A+d*O+f*T,r[9]=u*N+h*F+d*P+f*U,r[13]=u*g+h*R+d*k+f*Z,r[2]=_*D+y*x+m*L+p*v,r[6]=_*w+y*A+m*O+p*T,r[10]=_*N+y*F+m*P+p*U,r[14]=_*g+y*R+m*k+p*Z,r[3]=C*D+E*x+M*L+z*v,r[7]=C*w+E*A+M*O+z*T,r[11]=C*N+E*F+M*P+z*U,r[15]=C*g+E*R+M*k+z*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],_=t[3],y=t[7],m=t[11],p=t[15];return _*(+r*l*h-s*c*h-r*a*d+n*c*d+s*a*f-n*l*f)+y*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*u-r*l*u)+m*(+e*c*h-e*a*f-r*o*h+n*o*f+r*a*u-n*c*u)+p*(-s*a*u-e*l*h+e*a*d+s*o*h-n*o*d+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],_=t[12],y=t[13],m=t[14],p=t[15],C=h*m*c-y*d*c+y*l*f-a*m*f-h*l*p+a*d*p,E=_*d*c-u*m*c-_*l*f+o*m*f+u*l*p-o*d*p,M=u*y*c-_*h*c+_*a*f-o*y*f-u*a*p+o*h*p,z=_*h*l-u*y*l-_*a*d+o*y*d+u*a*m-o*h*m,D=e*C+n*E+s*M+r*z;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/D;return t[0]=C*w,t[1]=(y*d*r-h*m*r-y*s*f+n*m*f+h*s*p-n*d*p)*w,t[2]=(a*m*r-y*l*r+y*s*c-n*m*c-a*s*p+n*l*p)*w,t[3]=(h*l*r-a*d*r-h*s*c+n*d*c+a*s*f-n*l*f)*w,t[4]=E*w,t[5]=(u*m*r-_*d*r+_*s*f-e*m*f-u*s*p+e*d*p)*w,t[6]=(_*l*r-o*m*r-_*s*c+e*m*c+o*s*p-e*l*p)*w,t[7]=(o*d*r-u*l*r+u*s*c-e*d*c-o*s*f+e*l*f)*w,t[8]=M*w,t[9]=(_*h*r-u*y*r-_*n*f+e*y*f+u*n*p-e*h*p)*w,t[10]=(o*y*r-_*a*r+_*n*c-e*y*c-o*n*p+e*a*p)*w,t[11]=(u*a*r-o*h*r-u*n*c+e*h*c+o*n*f-e*a*f)*w,t[12]=z*w,t[13]=(u*y*s-_*h*s+_*n*d-e*y*d-u*n*m+e*h*m)*w,t[14]=(_*a*s-o*y*s-_*n*l+e*y*l+o*n*m-e*a*m)*w,t[15]=(o*h*s-u*a*s+u*n*l-e*h*l-o*n*d+e*a*d)*w,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,_=r*h,y=o*u,m=o*h,p=a*h,C=l*c,E=l*u,M=l*h,z=n.x,D=n.y,w=n.z;return s[0]=(1-(y+p))*z,s[1]=(f+M)*z,s[2]=(_-E)*z,s[3]=0,s[4]=(f-M)*D,s[5]=(1-(d+p))*D,s[6]=(m+C)*D,s[7]=0,s[8]=(_+E)*w,s[9]=(m-C)*w,s[10]=(1-(d+y))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Bs.set(s[0],s[1],s[2]).length(),o=Bs.set(s[4],s[5],s[6]).length(),a=Bs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],On.copy(this);let c=1/r,u=1/o,h=1/a;return On.elements[0]*=c,On.elements[1]*=c,On.elements[2]*=c,On.elements[4]*=u,On.elements[5]*=u,On.elements[6]*=u,On.elements[8]*=h,On.elements[9]*=h,On.elements[10]*=h,e.setFromRotationMatrix(On),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=vi){let l=this.elements,c=2*r/(e-t),u=2*r/(n-s),h=(e+t)/(e-t),d=(n+s)/(n-s),f,_;if(a===vi)f=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Po)f=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=vi){let l=this.elements,c=1/(e-t),u=1/(n-s),h=1/(o-r),d=(e+t)*c,f=(n+s)*u,_,y;if(a===vi)_=(o+r)*h,y=-2*h;else if(a===Po)_=r*h,y=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=y,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Bs=new V,On=new ye,_d=new V(0,0,0),vd=new V(1,1,1),Oi=new V,oo=new V,pn=new V,Rh=new ye,Ih=new Xi,ei=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ke(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Rh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ih.setFromEuler(this),this.setFromQuaternion(Ih,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ei.DEFAULT_ORDER="XYZ";var Dr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},yd=0,Ph=new V,zs=new Xi,pi=new ye,ao=new V,wr=new V,Md=new V,bd=new Xi,Lh=new V(1,0,0),Dh=new V(0,1,0),Uh=new V(0,0,1),Nh={type:"added"},Sd={type:"removed"},ks={type:"childadded",child:null},Ia={type:"childremoved",child:null},Qe=class i extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=Or(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new ei,n=new Xi,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new Vt}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.multiply(zs),this}rotateOnWorldAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.premultiply(zs),this}rotateX(t){return this.rotateOnAxis(Lh,t)}rotateY(t){return this.rotateOnAxis(Dh,t)}rotateZ(t){return this.rotateOnAxis(Uh,t)}translateOnAxis(t,e){return Ph.copy(t).applyQuaternion(this.quaternion),this.position.add(Ph.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Lh,t)}translateY(t){return this.translateOnAxis(Dh,t)}translateZ(t){return this.translateOnAxis(Uh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ao.copy(t):ao.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(wr,ao,this.up):pi.lookAt(ao,wr,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),zs.setFromRotationMatrix(pi),this.quaternion.premultiply(zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nh),ks.child=t,this.dispatchEvent(ks),ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sd),Ia.child=t,this.dispatchEvent(Ia),Ia.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nh),ks.child=t,this.dispatchEvent(ks),ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,t,Md),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,bd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),f=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Qe.DEFAULT_UP=new V(0,1,0);Qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bn=new V,mi=new V,Pa=new V,gi=new V,Vs=new V,Hs=new V,Fh=new V,La=new V,Da=new V,Ua=new V,Na=new Ce,Fa=new Ce,Oa=new Ce,ds=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Bn.subVectors(t,e),s.cross(Bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Bn.subVectors(s,e),mi.subVectors(n,e),Pa.subVectors(t,e);let o=Bn.dot(Bn),a=Bn.dot(mi),l=Bn.dot(Pa),c=mi.dot(mi),u=mi.dot(Pa),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,_=(o*u-a*l)*d;return r.set(1-f-_,_,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gi.x),l.addScaledVector(o,gi.y),l.addScaledVector(a,gi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Na.setScalar(0),Fa.setScalar(0),Oa.setScalar(0),Na.fromBufferAttribute(t,e),Fa.fromBufferAttribute(t,n),Oa.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Na,r.x),o.addScaledVector(Fa,r.y),o.addScaledVector(Oa,r.z),o}static isFrontFacing(t,e,n,s){return Bn.subVectors(n,e),mi.subVectors(t,e),Bn.cross(mi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),Bn.cross(mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Vs.subVectors(s,n),Hs.subVectors(r,n),La.subVectors(t,n);let l=Vs.dot(La),c=Hs.dot(La);if(l<=0&&c<=0)return e.copy(n);Da.subVectors(t,s);let u=Vs.dot(Da),h=Hs.dot(Da);if(u>=0&&h<=u)return e.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(Vs,o);Ua.subVectors(t,r);let f=Vs.dot(Ua),_=Hs.dot(Ua);if(_>=0&&f<=_)return e.copy(r);let y=f*c-l*_;if(y<=0&&c>=0&&_<=0)return a=c/(c-_),e.copy(n).addScaledVector(Hs,a);let m=u*_-f*h;if(m<=0&&h-u>=0&&f-_>=0)return Fh.subVectors(r,s),a=(h-u)/(h-u+(f-_)),e.copy(s).addScaledVector(Fh,a);let p=1/(m+y+d);return o=y*p,a=d*p,e.copy(n).addScaledVector(Vs,o).addScaledVector(Hs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Lu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},lo={h:0,s:0,l:0};function Ba(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=re.workingColorSpace){if(t=hd(t,1),e=ke(e,0,1),n=ke(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ba(o,r,t+1/3),this.g=Ba(o,r,t),this.b=Ba(o,r,t-1/3)}return re.toWorkingColorSpace(this,s),this}setStyle(t,e=rn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){let n=Lu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=yi(t.r),this.g=yi(t.g),this.b=yi(t.b),this}copyLinearToSRGB(t){return this.r=$s(t.r),this.g=$s(t.g),this.b=$s(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return re.fromWorkingColorSpace(Ze.copy(this),t),Math.round(ke(Ze.r*255,0,255))*65536+Math.round(ke(Ze.g*255,0,255))*256+Math.round(ke(Ze.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.fromWorkingColorSpace(Ze.copy(this),e);let n=Ze.r,s=Ze.g,r=Ze.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=re.workingColorSpace){return re.fromWorkingColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=rn){re.fromWorkingColorSpace(Ze.copy(this),t);let e=Ze.r,n=Ze.g,s=Ze.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Bi),this.setHSL(Bi.h+t,Bi.s+e,Bi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Bi),t.getHSL(lo);let n=Ma(Bi.h,lo.h,e),s=Ma(Bi.s,lo.s,e),r=Ma(Bi.l,lo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ze=new jt;jt.NAMES=Lu;var wd=0,vs=class extends Wi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=Or(),this.name="",this.blending=Zs,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ja,this.blendDst=Qa,this.blendEquation=fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ds,this.stencilZFail=Ds,this.stencilZPass=Ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Zs&&(n.blending=this.blending),this.side!==Gi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ja&&(n.blendSrc=this.blendSrc),this.blendDst!==Qa&&(n.blendDst=this.blendDst),this.blendEquation!==fs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==js&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ds&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ds&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ds&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ys=class extends vs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ie=new V,co=new Dt,Cn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=yh,this.updateRanges=[],this.gpuType=_i,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)co.fromBufferAttribute(this,e),co.applyMatrix3(t),this.setXY(e,co.x,co.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Mr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=sn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Mr(e,this.array)),e}setX(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Mr(e,this.array)),e}setY(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Mr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Mr(e,this.array)),e}setW(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),n=sn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),n=sn(n,this.array),s=sn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),n=sn(n,this.array),s=sn(s,this.array),r=sn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==yh&&(t.usage=this.usage),t}};var Fo=class extends Cn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Oo=class extends Cn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var xe=class extends Cn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Td=0,An=new ye,za=new Qe,Gs=new V,mn=new _s,Tr=new _s,ze=new V,ln=class i extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=Or(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Pu(t)?Oo:Fo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return An.makeRotationFromQuaternion(t),this.applyMatrix4(An),this}rotateX(t){return An.makeRotationX(t),this.applyMatrix4(An),this}rotateY(t){return An.makeRotationY(t),this.applyMatrix4(An),this}rotateZ(t){return An.makeRotationZ(t),this.applyMatrix4(An),this}translate(t,e,n){return An.makeTranslation(t,e,n),this.applyMatrix4(An),this}scale(t,e,n){return An.makeScale(t,e,n),this.applyMatrix4(An),this}lookAt(t){return za.lookAt(t),za.updateMatrix(),this.applyMatrix4(za.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new xe(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _s);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(ze.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(ze),ze.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(ze)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Lr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Tr.setFromBufferAttribute(a),this.morphTargetsRelative?(ze.addVectors(mn.min,Tr.min),mn.expandByPoint(ze),ze.addVectors(mn.max,Tr.max),mn.expandByPoint(ze)):(mn.expandByPoint(Tr.min),mn.expandByPoint(Tr.max))}mn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ze.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ze));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)ze.fromBufferAttribute(a,c),l&&(Gs.fromBufferAttribute(t,c),ze.add(Gs)),s=Math.max(s,n.distanceToSquared(ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Cn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let N=0;N<n.count;N++)a[N]=new V,l[N]=new V;let c=new V,u=new V,h=new V,d=new Dt,f=new Dt,_=new Dt,y=new V,m=new V;function p(N,g,x){c.fromBufferAttribute(n,N),u.fromBufferAttribute(n,g),h.fromBufferAttribute(n,x),d.fromBufferAttribute(r,N),f.fromBufferAttribute(r,g),_.fromBufferAttribute(r,x),u.sub(c),h.sub(c),f.sub(d),_.sub(d);let A=1/(f.x*_.y-_.x*f.y);isFinite(A)&&(y.copy(u).multiplyScalar(_.y).addScaledVector(h,-f.y).multiplyScalar(A),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-_.x).multiplyScalar(A),a[N].add(y),a[g].add(y),a[x].add(y),l[N].add(m),l[g].add(m),l[x].add(m))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let N=0,g=C.length;N<g;++N){let x=C[N],A=x.start,F=x.count;for(let R=A,L=A+F;R<L;R+=3)p(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let E=new V,M=new V,z=new V,D=new V;function w(N){z.fromBufferAttribute(s,N),D.copy(z);let g=a[N];E.copy(g),E.sub(z.multiplyScalar(z.dot(g))).normalize(),M.crossVectors(D,g);let A=M.dot(l[N])<0?-1:1;o.setXYZW(N,E.x,E.y,E.z,A)}for(let N=0,g=C.length;N<g;++N){let x=C[N],A=x.start,F=x.count;for(let R=A,L=A+F;R<L;R+=3)w(t.getX(R+0)),w(t.getX(R+1)),w(t.getX(R+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Cn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new V,r=new V,o=new V,a=new V,l=new V,c=new V,u=new V,h=new V;if(t)for(let d=0,f=t.count;d<f;d+=3){let _=t.getX(d+0),y=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ze.fromBufferAttribute(t,e),ze.normalize(),t.setXYZ(e,ze.x,ze.y,ze.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,_=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?f=l[y]*a.data.stride+a.offset:f=l[y]*u;for(let p=0;p<u;p++)d[_++]=c[f++]}return new Cn(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oh=new ye,as=new No,ho=new Lr,Bh=new V,uo=new V,fo=new V,po=new V,ka=new V,mo=new V,zh=new V,go=new V,gn=class extends Qe{constructor(t=new ln,e=new ys){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){mo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(ka.fromBufferAttribute(h,t),o?mo.addScaledVector(ka,u):mo.addScaledVector(ka.sub(e),u))}e.add(mo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(r),as.copy(t.ray).recast(t.near),!(ho.containsPoint(as.origin)===!1&&(as.intersectSphere(ho,Bh)===null||as.origin.distanceToSquared(Bh)>(t.far-t.near)**2))&&(Oh.copy(r).invert(),as.copy(t.ray).applyMatrix4(Oh),!(n.boundingBox!==null&&as.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,as)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,y=d.length;_<y;_++){let m=d[_],p=o[m.materialIndex],C=Math.max(m.start,f.start),E=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=C,z=E;M<z;M+=3){let D=a.getX(M),w=a.getX(M+1),N=a.getX(M+2);s=xo(this,p,t,n,c,u,h,D,w,N),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let m=_,p=y;m<p;m+=3){let C=a.getX(m),E=a.getX(m+1),M=a.getX(m+2);s=xo(this,o,t,n,c,u,h,C,E,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,y=d.length;_<y;_++){let m=d[_],p=o[m.materialIndex],C=Math.max(m.start,f.start),E=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=C,z=E;M<z;M+=3){let D=M,w=M+1,N=M+2;s=xo(this,p,t,n,c,u,h,D,w,N),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=_,p=y;m<p;m+=3){let C=m,E=m+1,M=m+2;s=xo(this,o,t,n,c,u,h,C,E,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Ed(i,t,e,n,s,r,o,a){let l;if(t.side===an?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Gi,a),l===null)return null;go.copy(a),go.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(go);return c<e.near||c>e.far?null:{distance:c,point:go.clone(),object:i}}function xo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,uo),i.getVertexPosition(l,fo),i.getVertexPosition(c,po);let u=Ed(i,t,e,n,uo,fo,po,zh);if(u){let h=new V;ds.getBarycoord(zh,uo,fo,po,h),s&&(u.uv=ds.getInterpolatedAttribute(s,a,l,c,h,new Dt)),r&&(u.uv1=ds.getInterpolatedAttribute(r,a,l,c,h,new Dt)),o&&(u.normal=ds.getInterpolatedAttribute(o,a,l,c,h,new V),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new V,materialIndex:0};ds.getNormal(uo,fo,po,d.normal),u.face=d,u.barycoord=h}return u}var Si=class i extends ln{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,s,o,2),_("x","z","y",1,-1,t,n,-e,s,o,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(u,3)),this.setAttribute("uv",new xe(h,2));function _(y,m,p,C,E,M,z,D,w,N,g){let x=M/w,A=z/N,F=M/2,R=z/2,L=D/2,O=w+1,P=N+1,k=0,v=0,T=new V;for(let U=0;U<P;U++){let Z=U*A-R;for(let H=0;H<O;H++){let lt=H*x-F;T[y]=lt*C,T[m]=Z*E,T[p]=L,c.push(T.x,T.y,T.z),T[y]=0,T[m]=0,T[p]=D>0?1:-1,u.push(T.x,T.y,T.z),h.push(H/w),h.push(1-U/N),k+=1}}for(let U=0;U<N;U++)for(let Z=0;Z<w;Z++){let H=d+Z+O*U,lt=d+Z+O*(U+1),B=d+(Z+1)+O*(U+1),Y=d+(Z+1)+O*U;l.push(H,lt,Y),l.push(lt,B,Y),v+=6}a.addGroup(f,v,g),f+=v,d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ir(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ke(i){let t={};for(let e=0;e<i.length;e++){let n=ir(i[e]);for(let s in n)t[s]=n[s]}return t}function Ad(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Du(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}var Cd={clone:ir,merge:Ke},Rd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Id=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ni=class extends vs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rd,this.fragmentShader=Id,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ir(t.uniforms),this.uniformsGroups=Ad(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Bo=class extends Qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=vi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},zi=new V,kh=new Dt,Vh=new Dt,je=class extends Bo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Bl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ya*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Bl*2*Math.atan(Math.tan(ya*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zi.x,zi.y).multiplyScalar(-t/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zi.x,zi.y).multiplyScalar(-t/zi.z)}getViewSize(t,e){return this.getViewBounds(t,kh,Vh),e.subVectors(Vh,kh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ya*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ws=-90,Xs=1,Hl=class extends Qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new je(Ws,Xs,t,e);s.layers=this.layers,this.add(s);let r=new je(Ws,Xs,t,e);r.layers=this.layers,this.add(r);let o=new je(Ws,Xs,t,e);o.layers=this.layers,this.add(o);let a=new je(Ws,Xs,t,e);a.layers=this.layers,this.add(a);let l=new je(Ws,Xs,t,e);l.layers=this.layers,this.add(l);let c=new je(Ws,Xs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===vi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Po)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},zo=class extends xn{constructor(t,e,n,s,r,o,a,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:Qs,super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Gl=class extends bi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new zo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ti}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Si(5,5,5),r=new ni({name:"CubemapFromEquirect",uniforms:ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:Vi});r.uniforms.tEquirect.value=e;let o=new gn(s,r),a=e.minFilter;return e.minFilter===gs&&(e.minFilter=ti),new Hl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Va=new V,Pd=new V,Ld=new Vt,zn=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Va.subVectors(n,e).cross(Pd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Va),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ld.getNormalMatrix(t),s=this.coplanarPoint(Va).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ls=new Lr,_o=new V,Ur=class{constructor(t=new zn,e=new zn,n=new zn,s=new zn,r=new zn,o=new zn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=vi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],h=s[6],d=s[7],f=s[8],_=s[9],y=s[10],m=s[11],p=s[12],C=s[13],E=s[14],M=s[15];if(n[0].setComponents(l-r,d-c,m-f,M-p).normalize(),n[1].setComponents(l+r,d+c,m+f,M+p).normalize(),n[2].setComponents(l+o,d+u,m+_,M+C).normalize(),n[3].setComponents(l-o,d-u,m-_,M-C).normalize(),n[4].setComponents(l-a,d-h,m-y,M-E).normalize(),e===vi)n[5].setComponents(l+a,d+h,m+y,M+E).normalize();else if(e===Po)n[5].setComponents(a,h,y,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(t){return ls.center.set(0,0,0),ls.radius=.7071067811865476,ls.applyMatrix4(t.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(_o.x=s.normal.x>0?t.max.x:t.min.x,_o.y=s.normal.y>0?t.max.y:t.min.y,_o.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(_o)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Uu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Dd(i){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,_)=>f.start-_.start);let d=0;for(let f=1;f<h.length;f++){let _=h[d],y=h[f];y.start<=_.start+_.count+1?_.count=Math.max(_.count,y.start+y.count-_.start):(++d,h[d]=y)}h.length=d+1;for(let f=0,_=h.length;f<_;f++){let y=h[f];i.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var sr=class i extends ln{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=t/a,d=e/l,f=[],_=[],y=[],m=[];for(let p=0;p<u;p++){let C=p*d-o;for(let E=0;E<c;E++){let M=E*h-r;_.push(M,-C,0),y.push(0,0,1),m.push(E/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let C=0;C<a;C++){let E=C+c*p,M=C+c*(p+1),z=C+1+c*(p+1),D=C+1+c*p;f.push(E,M,D),f.push(M,z,D)}this.setIndex(f),this.setAttribute("position",new xe(_,3)),this.setAttribute("normal",new xe(y,3)),this.setAttribute("uv",new xe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ud=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nd=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Fd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Od=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Vd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hd=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Gd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qd=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Yd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Zd=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Jd=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,$d=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ep=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,np=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,ip=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,sp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,rp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,op=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ap=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hp="gl_FragColor = linearToOutputTexel( gl_FragColor );",up=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,dp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,mp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,xp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_p=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,bp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Ep=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Ap=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ip=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Lp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Dp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Up=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Np=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Op=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Gp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,$p=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,jp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,em=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,nm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,im=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,om=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,am=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,cm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,um=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,gm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,xm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,_m=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,vm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ym=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Mm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Sm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Em=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Am=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Cm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Lm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Um=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,km=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Vm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Hm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,qm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ym=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Zm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$m=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Km=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,jm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,t0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,e0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,n0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,i0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,s0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,r0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,o0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,a0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,l0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,c0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,h0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,u0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,f0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Jt={alphahash_fragment:Ud,alphahash_pars_fragment:Nd,alphamap_fragment:Fd,alphamap_pars_fragment:Od,alphatest_fragment:Bd,alphatest_pars_fragment:zd,aomap_fragment:kd,aomap_pars_fragment:Vd,batching_pars_vertex:Hd,batching_vertex:Gd,begin_vertex:Wd,beginnormal_vertex:Xd,bsdfs:qd,iridescence_fragment:Yd,bumpmap_pars_fragment:Zd,clipping_planes_fragment:Jd,clipping_planes_pars_fragment:$d,clipping_planes_pars_vertex:Kd,clipping_planes_vertex:jd,color_fragment:Qd,color_pars_fragment:tp,color_pars_vertex:ep,color_vertex:np,common:ip,cube_uv_reflection_fragment:sp,defaultnormal_vertex:rp,displacementmap_pars_vertex:op,displacementmap_vertex:ap,emissivemap_fragment:lp,emissivemap_pars_fragment:cp,colorspace_fragment:hp,colorspace_pars_fragment:up,envmap_fragment:fp,envmap_common_pars_fragment:dp,envmap_pars_fragment:pp,envmap_pars_vertex:mp,envmap_physical_pars_fragment:Ep,envmap_vertex:gp,fog_vertex:xp,fog_pars_vertex:_p,fog_fragment:vp,fog_pars_fragment:yp,gradientmap_pars_fragment:Mp,lightmap_pars_fragment:bp,lights_lambert_fragment:Sp,lights_lambert_pars_fragment:wp,lights_pars_begin:Tp,lights_toon_fragment:Ap,lights_toon_pars_fragment:Cp,lights_phong_fragment:Rp,lights_phong_pars_fragment:Ip,lights_physical_fragment:Pp,lights_physical_pars_fragment:Lp,lights_fragment_begin:Dp,lights_fragment_maps:Up,lights_fragment_end:Np,logdepthbuf_fragment:Fp,logdepthbuf_pars_fragment:Op,logdepthbuf_pars_vertex:Bp,logdepthbuf_vertex:zp,map_fragment:kp,map_pars_fragment:Vp,map_particle_fragment:Hp,map_particle_pars_fragment:Gp,metalnessmap_fragment:Wp,metalnessmap_pars_fragment:Xp,morphinstance_vertex:qp,morphcolor_vertex:Yp,morphnormal_vertex:Zp,morphtarget_pars_vertex:Jp,morphtarget_vertex:$p,normal_fragment_begin:Kp,normal_fragment_maps:jp,normal_pars_fragment:Qp,normal_pars_vertex:tm,normal_vertex:em,normalmap_pars_fragment:nm,clearcoat_normal_fragment_begin:im,clearcoat_normal_fragment_maps:sm,clearcoat_pars_fragment:rm,iridescence_pars_fragment:om,opaque_fragment:am,packing:lm,premultiplied_alpha_fragment:cm,project_vertex:hm,dithering_fragment:um,dithering_pars_fragment:fm,roughnessmap_fragment:dm,roughnessmap_pars_fragment:pm,shadowmap_pars_fragment:mm,shadowmap_pars_vertex:gm,shadowmap_vertex:xm,shadowmask_pars_fragment:_m,skinbase_vertex:vm,skinning_pars_vertex:ym,skinning_vertex:Mm,skinnormal_vertex:bm,specularmap_fragment:Sm,specularmap_pars_fragment:wm,tonemapping_fragment:Tm,tonemapping_pars_fragment:Em,transmission_fragment:Am,transmission_pars_fragment:Cm,uv_pars_fragment:Rm,uv_pars_vertex:Im,uv_vertex:Pm,worldpos_vertex:Lm,background_vert:Dm,background_frag:Um,backgroundCube_vert:Nm,backgroundCube_frag:Fm,cube_vert:Om,cube_frag:Bm,depth_vert:zm,depth_frag:km,distanceRGBA_vert:Vm,distanceRGBA_frag:Hm,equirect_vert:Gm,equirect_frag:Wm,linedashed_vert:Xm,linedashed_frag:qm,meshbasic_vert:Ym,meshbasic_frag:Zm,meshlambert_vert:Jm,meshlambert_frag:$m,meshmatcap_vert:Km,meshmatcap_frag:jm,meshnormal_vert:Qm,meshnormal_frag:t0,meshphong_vert:e0,meshphong_frag:n0,meshphysical_vert:i0,meshphysical_frag:s0,meshtoon_vert:r0,meshtoon_frag:o0,points_vert:a0,points_frag:l0,shadow_vert:c0,shadow_frag:h0,sprite_vert:u0,sprite_frag:f0},dt={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},Qn={basic:{uniforms:Ke([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:Ke([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new jt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:Ke([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:Ke([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:Ke([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new jt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:Ke([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:Ke([dt.points,dt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:Ke([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:Ke([dt.common,dt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:Ke([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:Ke([dt.sprite,dt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:Ke([dt.common,dt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:Ke([dt.lights,dt.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Qn.physical={uniforms:Ke([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var vo={r:0,b:0,g:0},cs=new ei,d0=new ye;function p0(i,t,e,n,s,r,o){let a=new jt(0),l=r===!0?0:1,c,u,h=null,d=0,f=null;function _(C){let E=C.isScene===!0?C.background:null;return E&&E.isTexture&&(E=(C.backgroundBlurriness>0?e:t).get(E)),E}function y(C){let E=!1,M=_(C);M===null?p(a,l):M&&M.isColor&&(p(M,1),E=!0);let z=i.xr.getEnvironmentBlendMode();z==="additive"?n.buffers.color.setClear(0,0,0,1,o):z==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(C,E){let M=_(E);M&&(M.isCubeTexture||M.mapping===ea)?(u===void 0&&(u=new gn(new Si(1,1,1),new ni({name:"BackgroundCubeMaterial",uniforms:ir(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(z,D,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),cs.copy(E.backgroundRotation),cs.x*=-1,cs.y*=-1,cs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(cs.y*=-1,cs.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(d0.makeRotationFromEuler(cs)),u.material.toneMapped=re.getTransfer(M.colorSpace)!==fe,(h!==M||d!==M.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=M,d=M.version,f=i.toneMapping),u.layers.enableAll(),C.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new gn(new sr(2,2),new ni({name:"BackgroundMaterial",uniforms:ir(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=re.getTransfer(M.colorSpace)!==fe,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||d!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,d=M.version,f=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null))}function p(C,E){C.getRGB(vo,Du(i)),n.buffers.color.setClear(vo.r,vo.g,vo.b,E,o)}return{getClearColor:function(){return a},setClearColor:function(C,E=1){a.set(C),l=E,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(C){l=C,p(a,l)},render:y,addToRenderList:m}}function m0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(x,A,F,R,L){let O=!1,P=h(R,F,A);r!==P&&(r=P,c(r.object)),O=f(x,R,F,L),O&&_(x,R,F,L),L!==null&&t.update(L,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,M(x,A,F,R),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function u(x){return i.deleteVertexArray(x)}function h(x,A,F){let R=F.wireframe===!0,L=n[x.id];L===void 0&&(L={},n[x.id]=L);let O=L[A.id];O===void 0&&(O={},L[A.id]=O);let P=O[R];return P===void 0&&(P=d(l()),O[R]=P),P}function d(x){let A=[],F=[],R=[];for(let L=0;L<e;L++)A[L]=0,F[L]=0,R[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:F,attributeDivisors:R,object:x,attributes:{},index:null}}function f(x,A,F,R){let L=r.attributes,O=A.attributes,P=0,k=F.getAttributes();for(let v in k)if(k[v].location>=0){let U=L[v],Z=O[v];if(Z===void 0&&(v==="instanceMatrix"&&x.instanceMatrix&&(Z=x.instanceMatrix),v==="instanceColor"&&x.instanceColor&&(Z=x.instanceColor)),U===void 0||U.attribute!==Z||Z&&U.data!==Z.data)return!0;P++}return r.attributesNum!==P||r.index!==R}function _(x,A,F,R){let L={},O=A.attributes,P=0,k=F.getAttributes();for(let v in k)if(k[v].location>=0){let U=O[v];U===void 0&&(v==="instanceMatrix"&&x.instanceMatrix&&(U=x.instanceMatrix),v==="instanceColor"&&x.instanceColor&&(U=x.instanceColor));let Z={};Z.attribute=U,U&&U.data&&(Z.data=U.data),L[v]=Z,P++}r.attributes=L,r.attributesNum=P,r.index=R}function y(){let x=r.newAttributes;for(let A=0,F=x.length;A<F;A++)x[A]=0}function m(x){p(x,0)}function p(x,A){let F=r.newAttributes,R=r.enabledAttributes,L=r.attributeDivisors;F[x]=1,R[x]===0&&(i.enableVertexAttribArray(x),R[x]=1),L[x]!==A&&(i.vertexAttribDivisor(x,A),L[x]=A)}function C(){let x=r.newAttributes,A=r.enabledAttributes;for(let F=0,R=A.length;F<R;F++)A[F]!==x[F]&&(i.disableVertexAttribArray(F),A[F]=0)}function E(x,A,F,R,L,O,P){P===!0?i.vertexAttribIPointer(x,A,F,L,O):i.vertexAttribPointer(x,A,F,R,L,O)}function M(x,A,F,R){y();let L=R.attributes,O=F.getAttributes(),P=A.defaultAttributeValues;for(let k in O){let v=O[k];if(v.location>=0){let T=L[k];if(T===void 0&&(k==="instanceMatrix"&&x.instanceMatrix&&(T=x.instanceMatrix),k==="instanceColor"&&x.instanceColor&&(T=x.instanceColor)),T!==void 0){let U=T.normalized,Z=T.itemSize,H=t.get(T);if(H===void 0)continue;let lt=H.buffer,B=H.type,Y=H.bytesPerElement,$=B===i.INT||B===i.UNSIGNED_INT||T.gpuType===Sc;if(T.isInterleavedBufferAttribute){let it=T.data,st=it.stride,bt=T.offset;if(it.isInstancedInterleavedBuffer){for(let Ft=0;Ft<v.locationSize;Ft++)p(v.location+Ft,it.meshPerAttribute);x.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Ft=0;Ft<v.locationSize;Ft++)m(v.location+Ft);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let Ft=0;Ft<v.locationSize;Ft++)E(v.location+Ft,Z/v.locationSize,B,U,st*Y,(bt+Z/v.locationSize*Ft)*Y,$)}else{if(T.isInstancedBufferAttribute){for(let it=0;it<v.locationSize;it++)p(v.location+it,T.meshPerAttribute);x.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=T.meshPerAttribute*T.count)}else for(let it=0;it<v.locationSize;it++)m(v.location+it);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let it=0;it<v.locationSize;it++)E(v.location+it,Z/v.locationSize,B,U,Z*Y,Z/v.locationSize*it*Y,$)}}else if(P!==void 0){let U=P[k];if(U!==void 0)switch(U.length){case 2:i.vertexAttrib2fv(v.location,U);break;case 3:i.vertexAttrib3fv(v.location,U);break;case 4:i.vertexAttrib4fv(v.location,U);break;default:i.vertexAttrib1fv(v.location,U)}}}}C()}function z(){N();for(let x in n){let A=n[x];for(let F in A){let R=A[F];for(let L in R)u(R[L].object),delete R[L];delete A[F]}delete n[x]}}function D(x){if(n[x.id]===void 0)return;let A=n[x.id];for(let F in A){let R=A[F];for(let L in R)u(R[L].object),delete R[L];delete A[F]}delete n[x.id]}function w(x){for(let A in n){let F=n[A];if(F[x.id]===void 0)continue;let R=F[x.id];for(let L in R)u(R[L].object),delete R[L];delete F[x.id]}}function N(){g(),o=!0,r!==s&&(r=s,c(r.object))}function g(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:g,dispose:z,releaseStatesOfGeometry:D,releaseStatesOfProgram:w,initAttributes:y,enableAttribute:m,disableUnusedAttributes:C}}function g0(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let _=0;_<h;_++)f+=u[_];e.update(f,n,1)}function l(c,u,h,d){if(h===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let _=0;_<c.length;_++)o(c[_],u[_],d[_]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let _=0;for(let y=0;y<h;y++)_+=u[y]*d[y];e.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function x0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==Vn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let N=w===Fr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Mi&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==_i&&!N)}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),C=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),z=_>0,D=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:C,maxVaryings:E,maxFragmentUniforms:M,vertexTextures:z,maxSamples:D}}function _0(i){let t=this,e=null,n=0,s=!1,r=!1,o=new zn,a=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){let _=h.clippingPlanes,y=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||_===null||_.length===0||r&&!m)r?u(null):c();else{let C=r?0:n,E=C*4,M=p.clippingState||null;l.value=M,M=u(_,d,E,f);for(let z=0;z!==E;++z)M[z]=e[z];p.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=C}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,_){let y=h!==null?h.length:0,m=null;if(y!==0){if(m=l.value,_!==!0||m===null){let p=f+y*4,C=d.matrixWorldInverse;a.getNormalMatrix(C),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,M=f;E!==y;++E,M+=4)o.copy(h[E]).applyMatrix4(C,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}function v0(i){let t=new WeakMap;function e(o,a){return a===al?o.mapping=Qs:a===ll&&(o.mapping=tr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===al||a===ll)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Gl(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ko=class extends Bo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ys=4,Hh=[.125,.215,.35,.446,.526,.582],ps=20,Ha=new ko,Gh=new jt,Ga=null,Wa=0,Xa=0,qa=!1,us=(1+Math.sqrt(5))/2,qs=1/us,Wh=[new V(-us,qs,0),new V(us,qs,0),new V(-qs,0,us),new V(qs,0,us),new V(0,us,-qs),new V(0,us,qs),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],Vo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ga=this._renderer.getRenderTarget(),Wa=this._renderer.getActiveCubeFace(),Xa=this._renderer.getActiveMipmapLevel(),qa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ga,Wa,Xa),this._renderer.xr.enabled=qa,t.scissorTest=!1,yo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Qs||t.mapping===tr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ga=this._renderer.getRenderTarget(),Wa=this._renderer.getActiveCubeFace(),Xa=this._renderer.getActiveMipmapLevel(),qa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ti,minFilter:ti,generateMipmaps:!1,type:Fr,format:Vn,colorSpace:ar,depthBuffer:!1},s=Xh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=y0(r)),this._blurMaterial=M0(r,t,e)}return s}_compileMaterial(t){let e=new gn(this._lodPlanes[0],t);this._renderer.compile(e,Ha)}_sceneToCubeUV(t,e,n,s){let a=new je(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Gh),u.toneMapping=Hi,u.autoClear=!1;let f=new ys({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),_=new gn(new Si,f),y=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,y=!0):(f.color.copy(Gh),y=!0);for(let p=0;p<6;p++){let C=p%3;C===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):C===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let E=this._cubeSize;yo(s,C*E,p>2?E:0,E,E),u.setRenderTarget(s),y&&u.render(_,a),u.render(t,a)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=d,u.autoClear=h,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Qs||t.mapping===tr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new gn(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;yo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Ha)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Wh[(s-r-1)%Wh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new gn(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ps-1),y=r/_,m=isFinite(r)?1+Math.floor(u*y):ps;m>ps&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ps}`);let p=[],C=0;for(let w=0;w<ps;++w){let N=w/y,g=Math.exp(-N*N/2);p.push(g),w===0?C+=g:w<m&&(C+=2*g)}for(let w=0;w<p.length;w++)p[w]=p[w]/C;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:E}=this;d.dTheta.value=_,d.mipInt.value=E-n;let M=this._sizeLods[s],z=3*M*(s>E-Ys?s-E+Ys:0),D=4*(this._cubeSize-M);yo(e,z,D,3*M,2*M),l.setRenderTarget(e),l.render(h,Ha)}};function y0(i){let t=[],e=[],n=[],s=i,r=i-Ys+1+Hh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Ys?l=Hh[o-i+Ys-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,_=6,y=3,m=2,p=1,C=new Float32Array(y*_*f),E=new Float32Array(m*_*f),M=new Float32Array(p*_*f);for(let D=0;D<f;D++){let w=D%3*2/3-1,N=D>2?0:-1,g=[w,N,0,w+2/3,N,0,w+2/3,N+1,0,w,N,0,w+2/3,N+1,0,w,N+1,0];C.set(g,y*_*D),E.set(d,m*_*D);let x=[D,D,D,D,D,D];M.set(x,p*_*D)}let z=new ln;z.setAttribute("position",new Cn(C,y)),z.setAttribute("uv",new Cn(E,m)),z.setAttribute("faceIndex",new Cn(M,p)),t.push(z),s>Ys&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Xh(i,t,e){let n=new bi(i,t,e);return n.texture.mapping=ea,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function yo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function M0(i,t,e){let n=new Float32Array(ps),s=new V(0,1,0);return new ni({name:"SphericalGaussianBlur",defines:{n:ps,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Rc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function qh(){return new ni({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function Yh(){return new ni({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function Rc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function b0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===al||l===ll,u=l===Qs||l===tr;if(c||u){let h=t.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Vo(i)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return c&&f&&f.height>0||u&&f&&s(f)?(e===null&&(e=new Vo(i)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function S0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Er("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function w0(i,t,e,n){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&t.remove(d.index);for(let _ in d.attributes)t.remove(d.attributes[_]);for(let _ in d.morphAttributes){let y=d.morphAttributes[_];for(let m=0,p=y.length;m<p;m++)t.remove(y[m])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(h){let d=h.attributes;for(let _ in d)t.update(d[_],i.ARRAY_BUFFER);let f=h.morphAttributes;for(let _ in f){let y=f[_];for(let m=0,p=y.length;m<p;m++)t.update(y[m],i.ARRAY_BUFFER)}}function c(h){let d=[],f=h.index,_=h.attributes.position,y=0;if(f!==null){let C=f.array;y=f.version;for(let E=0,M=C.length;E<M;E+=3){let z=C[E+0],D=C[E+1],w=C[E+2];d.push(z,D,D,w,w,z)}}else if(_!==void 0){let C=_.array;y=_.version;for(let E=0,M=C.length/3-1;E<M;E+=3){let z=E+0,D=E+1,w=E+2;d.push(z,D,D,w,w,z)}}else return;let m=new(Pu(d)?Oo:Fo)(d,1);m.version=y;let p=r.get(h);p&&t.remove(p),r.set(h,m)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function T0(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,_){_!==0&&(i.drawElementsInstanced(n,f,r,d*o,_),e.update(f,n,_))}function u(d,f,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,_);let m=0;for(let p=0;p<_;p++)m+=f[p];e.update(m,n,1)}function h(d,f,_,y){if(_===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,y,0,_);let p=0;for(let C=0;C<_;C++)p+=f[C]*y[C];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function E0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function A0(i,t,e){let n=new WeakMap,s=new Ce;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let g=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",g)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],C=a.morphAttributes.color||[],E=0;f===!0&&(E=1),_===!0&&(E=2),y===!0&&(E=3);let M=a.attributes.position.count*E,z=1;M>t.maxTextureSize&&(z=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let D=new Float32Array(M*z*4*h),w=new Uo(D,M,z,h);w.type=_i,w.needsUpdate=!0;let N=E*4;for(let x=0;x<h;x++){let A=m[x],F=p[x],R=C[x],L=M*z*4*x;for(let O=0;O<A.count;O++){let P=O*N;f===!0&&(s.fromBufferAttribute(A,O),D[L+P+0]=s.x,D[L+P+1]=s.y,D[L+P+2]=s.z,D[L+P+3]=0),_===!0&&(s.fromBufferAttribute(F,O),D[L+P+4]=s.x,D[L+P+5]=s.y,D[L+P+6]=s.z,D[L+P+7]=0),y===!0&&(s.fromBufferAttribute(R,O),D[L+P+8]=s.x,D[L+P+9]=s.y,D[L+P+10]=s.z,D[L+P+11]=R.itemSize===4?s.w:1)}}d={count:h,texture:w,size:new Dt(M,z)},n.set(a,d),a.addEventListener("dispose",g)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let _=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function C0(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Ho=class extends xn{constructor(t,e,n,s,r,o,a,l,c,u=Js){if(u!==Js&&u!==nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Js&&(n=xs),n===void 0&&u===nr&&(n=er),super(null,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Hn,this.minFilter=l!==void 0?l:Hn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Nu=new xn,Zh=new Ho(1,1),Fu=new Uo,Ou=new Vl,Bu=new zo,Jh=[],$h=[],Kh=new Float32Array(16),jh=new Float32Array(9),Qh=new Float32Array(4);function lr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Jh[s];if(r===void 0&&(r=new Float32Array(s),Jh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ne(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Fe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ia(i,t){let e=$h[t];e===void 0&&(e=new Int32Array(t),$h[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function R0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function I0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2fv(this.addr,t),Fe(e,t)}}function P0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;i.uniform3fv(this.addr,t),Fe(e,t)}}function L0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4fv(this.addr,t),Fe(e,t)}}function D0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;Qh.set(n),i.uniformMatrix2fv(this.addr,!1,Qh),Fe(e,n)}}function U0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;jh.set(n),i.uniformMatrix3fv(this.addr,!1,jh),Fe(e,n)}}function N0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;Kh.set(n),i.uniformMatrix4fv(this.addr,!1,Kh),Fe(e,n)}}function F0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function O0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2iv(this.addr,t),Fe(e,t)}}function B0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3iv(this.addr,t),Fe(e,t)}}function z0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4iv(this.addr,t),Fe(e,t)}}function k0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function V0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2uiv(this.addr,t),Fe(e,t)}}function H0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3uiv(this.addr,t),Fe(e,t)}}function G0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4uiv(this.addr,t),Fe(e,t)}}function W0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Zh.compareFunction=Iu,r=Zh):r=Nu,e.setTexture2D(t||r,s)}function X0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ou,s)}function q0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Bu,s)}function Y0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Fu,s)}function Z0(i){switch(i){case 5126:return R0;case 35664:return I0;case 35665:return P0;case 35666:return L0;case 35674:return D0;case 35675:return U0;case 35676:return N0;case 5124:case 35670:return F0;case 35667:case 35671:return O0;case 35668:case 35672:return B0;case 35669:case 35673:return z0;case 5125:return k0;case 36294:return V0;case 36295:return H0;case 36296:return G0;case 35678:case 36198:case 36298:case 36306:case 35682:return W0;case 35679:case 36299:case 36307:return X0;case 35680:case 36300:case 36308:case 36293:return q0;case 36289:case 36303:case 36311:case 36292:return Y0}}function J0(i,t){i.uniform1fv(this.addr,t)}function $0(i,t){let e=lr(t,this.size,2);i.uniform2fv(this.addr,e)}function K0(i,t){let e=lr(t,this.size,3);i.uniform3fv(this.addr,e)}function j0(i,t){let e=lr(t,this.size,4);i.uniform4fv(this.addr,e)}function Q0(i,t){let e=lr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function tg(i,t){let e=lr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function eg(i,t){let e=lr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ng(i,t){i.uniform1iv(this.addr,t)}function ig(i,t){i.uniform2iv(this.addr,t)}function sg(i,t){i.uniform3iv(this.addr,t)}function rg(i,t){i.uniform4iv(this.addr,t)}function og(i,t){i.uniform1uiv(this.addr,t)}function ag(i,t){i.uniform2uiv(this.addr,t)}function lg(i,t){i.uniform3uiv(this.addr,t)}function cg(i,t){i.uniform4uiv(this.addr,t)}function hg(i,t,e){let n=this.cache,s=t.length,r=ia(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Nu,r[o])}function ug(i,t,e){let n=this.cache,s=t.length,r=ia(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Ou,r[o])}function fg(i,t,e){let n=this.cache,s=t.length,r=ia(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Bu,r[o])}function dg(i,t,e){let n=this.cache,s=t.length,r=ia(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Fu,r[o])}function pg(i){switch(i){case 5126:return J0;case 35664:return $0;case 35665:return K0;case 35666:return j0;case 35674:return Q0;case 35675:return tg;case 35676:return eg;case 5124:case 35670:return ng;case 35667:case 35671:return ig;case 35668:case 35672:return sg;case 35669:case 35673:return rg;case 5125:return og;case 36294:return ag;case 36295:return lg;case 36296:return cg;case 35678:case 36198:case 36298:case 36306:case 35682:return hg;case 35679:case 36299:case 36307:return ug;case 35680:case 36300:case 36308:case 36293:return fg;case 36289:case 36303:case 36311:case 36292:return dg}}var Wl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Z0(e.type)}},Xl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=pg(e.type)}},ql=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ya=/(\w+)(\])?(\[|\.)?/g;function tu(i,t){i.seq.push(t),i.map[t.id]=t}function mg(i,t,e){let n=i.name,s=n.length;for(Ya.lastIndex=0;;){let r=Ya.exec(n),o=Ya.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){tu(e,c===void 0?new Wl(a,i,t):new Xl(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new ql(a),tu(e,h)),e=h}}}var Ks=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);mg(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function eu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var gg=37297,xg=0;function _g(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var nu=new Vt;function vg(i){re._getMatrix(nu,re.workingColorSpace,i);let t=`mat3( ${nu.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(i)){case na:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function iu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+_g(i.getShaderSource(t),o)}else return s}function yg(i,t){let e=vg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Mg(i,t){let e;switch(t){case qf:e="Linear";break;case Yf:e="Reinhard";break;case Zf:e="Cineon";break;case Jf:e="ACESFilmic";break;case Kf:e="AgX";break;case jf:e="Neutral";break;case $f:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Mo=new V;function bg(){re.getLuminanceCoefficients(Mo);let i=Mo.x.toFixed(4),t=Mo.y.toFixed(4),e=Mo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ar).join(`
`)}function wg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Tg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ar(i){return i!==""}function su(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ru(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Eg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yl(i){return i.replace(Eg,Cg)}var Ag=new Map;function Cg(i,t){let e=Jt[t];if(e===void 0){let n=Ag.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Yl(e)}var Rg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ou(i){return i.replace(Rg,Ig)}function Ig(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function au(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Pg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===xu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Tf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===xi&&(t="SHADOWMAP_TYPE_VSM"),t}function Lg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Qs:case tr:t="ENVMAP_TYPE_CUBE";break;case ea:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Dg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case tr:t="ENVMAP_MODE_REFRACTION";break}return t}function Ug(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case bc:t="ENVMAP_BLENDING_MULTIPLY";break;case Wf:t="ENVMAP_BLENDING_MIX";break;case Xf:t="ENVMAP_BLENDING_ADD";break}return t}function Ng(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Fg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Pg(e),c=Lg(e),u=Dg(e),h=Ug(e),d=Ng(e),f=Sg(e),_=wg(r),y=s.createProgram(),m,p,C=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Ar).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Ar).join(`
`),p.length>0&&(p+=`
`)):(m=[au(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ar).join(`
`),p=[au(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hi?"#define TONE_MAPPING":"",e.toneMapping!==Hi?Jt.tonemapping_pars_fragment:"",e.toneMapping!==Hi?Mg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,yg("linearToOutputTexel",e.outputColorSpace),bg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ar).join(`
`)),o=Yl(o),o=su(o,e),o=ru(o,e),a=Yl(a),a=su(a,e),a=ru(a,e),o=ou(o),a=ou(a),e.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let E=C+m+o,M=C+p+a,z=eu(s,s.VERTEX_SHADER,E),D=eu(s,s.FRAGMENT_SHADER,M);s.attachShader(y,z),s.attachShader(y,D),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function w(A){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(y).trim(),R=s.getShaderInfoLog(z).trim(),L=s.getShaderInfoLog(D).trim(),O=!0,P=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,z,D);else{let k=iu(s,z,"vertex"),v=iu(s,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+F+`
`+k+`
`+v)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(R===""||L==="")&&(P=!1);P&&(A.diagnostics={runnable:O,programLog:F,vertexShader:{log:R,prefix:m},fragmentShader:{log:L,prefix:p}})}s.deleteShader(z),s.deleteShader(D),N=new Ks(s,y),g=Tg(s,y)}let N;this.getUniforms=function(){return N===void 0&&w(this),N};let g;this.getAttributes=function(){return g===void 0&&w(this),g};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(y,gg)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=xg++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=z,this.fragmentShader=D,this}var Og=0,Zl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Jl(t),e.set(t,n)),n}},Jl=class{constructor(t){this.id=Og++,this.code=t,this.usedTimes=0}};function Bg(i,t,e,n,s,r,o){let a=new Dr,l=new Zl,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(g){return c.add(g),g===0?"uv":`uv${g}`}function m(g,x,A,F,R){let L=F.fog,O=R.geometry,P=g.isMeshStandardMaterial?F.environment:null,k=(g.isMeshStandardMaterial?e:t).get(g.envMap||P),v=k&&k.mapping===ea?k.image.height:null,T=_[g.type];g.precision!==null&&(f=s.getMaxPrecision(g.precision),f!==g.precision&&console.warn("THREE.WebGLProgram.getParameters:",g.precision,"not supported, using",f,"instead."));let U=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Z=U!==void 0?U.length:0,H=0;O.morphAttributes.position!==void 0&&(H=1),O.morphAttributes.normal!==void 0&&(H=2),O.morphAttributes.color!==void 0&&(H=3);let lt,B,Y,$;if(T){let ue=Qn[T];lt=ue.vertexShader,B=ue.fragmentShader}else lt=g.vertexShader,B=g.fragmentShader,l.update(g),Y=l.getVertexShaderID(g),$=l.getFragmentShaderID(g);let it=i.getRenderTarget(),st=i.state.buffers.depth.getReversed(),bt=R.isInstancedMesh===!0,Ft=R.isBatchedMesh===!0,oe=!!g.map,Yt=!!g.matcap,se=!!k,W=!!g.aoMap,Ue=!!g.lightMap,Gt=!!g.bumpMap,Wt=!!g.normalMap,Lt=!!g.displacementMap,ae=!!g.emissiveMap,At=!!g.metalnessMap,I=!!g.roughnessMap,b=g.anisotropy>0,J=g.clearcoat>0,rt=g.dispersion>0,at=g.iridescence>0,nt=g.sheen>0,Tt=g.transmission>0,ft=b&&!!g.anisotropyMap,yt=J&&!!g.clearcoatMap,ee=J&&!!g.clearcoatNormalMap,ct=J&&!!g.clearcoatRoughnessMap,_t=at&&!!g.iridescenceMap,Ot=at&&!!g.iridescenceThicknessMap,Ct=nt&&!!g.sheenColorMap,pt=nt&&!!g.sheenRoughnessMap,Ht=!!g.specularMap,Zt=!!g.specularColorMap,me=!!g.specularIntensityMap,G=Tt&&!!g.transmissionMap,mt=Tt&&!!g.thicknessMap,et=!!g.gradientMap,ot=!!g.alphaMap,vt=g.alphaTest>0,gt=!!g.alphaHash,Xt=!!g.extensions,Ae=Hi;g.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Ae=i.toneMapping);let qe={shaderID:T,shaderType:g.type,shaderName:g.name,vertexShader:lt,fragmentShader:B,defines:g.defines,customVertexShaderID:Y,customFragmentShaderID:$,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:f,batching:Ft,batchingColor:Ft&&R._colorsTexture!==null,instancing:bt,instancingColor:bt&&R.instanceColor!==null,instancingMorph:bt&&R.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:it===null?i.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:ar,alphaToCoverage:!!g.alphaToCoverage,map:oe,matcap:Yt,envMap:se,envMapMode:se&&k.mapping,envMapCubeUVHeight:v,aoMap:W,lightMap:Ue,bumpMap:Gt,normalMap:Wt,displacementMap:d&&Lt,emissiveMap:ae,normalMapObjectSpace:Wt&&g.normalMapType===nd,normalMapTangentSpace:Wt&&g.normalMapType===Ru,metalnessMap:At,roughnessMap:I,anisotropy:b,anisotropyMap:ft,clearcoat:J,clearcoatMap:yt,clearcoatNormalMap:ee,clearcoatRoughnessMap:ct,dispersion:rt,iridescence:at,iridescenceMap:_t,iridescenceThicknessMap:Ot,sheen:nt,sheenColorMap:Ct,sheenRoughnessMap:pt,specularMap:Ht,specularColorMap:Zt,specularIntensityMap:me,transmission:Tt,transmissionMap:G,thicknessMap:mt,gradientMap:et,opaque:g.transparent===!1&&g.blending===Zs&&g.alphaToCoverage===!1,alphaMap:ot,alphaTest:vt,alphaHash:gt,combine:g.combine,mapUv:oe&&y(g.map.channel),aoMapUv:W&&y(g.aoMap.channel),lightMapUv:Ue&&y(g.lightMap.channel),bumpMapUv:Gt&&y(g.bumpMap.channel),normalMapUv:Wt&&y(g.normalMap.channel),displacementMapUv:Lt&&y(g.displacementMap.channel),emissiveMapUv:ae&&y(g.emissiveMap.channel),metalnessMapUv:At&&y(g.metalnessMap.channel),roughnessMapUv:I&&y(g.roughnessMap.channel),anisotropyMapUv:ft&&y(g.anisotropyMap.channel),clearcoatMapUv:yt&&y(g.clearcoatMap.channel),clearcoatNormalMapUv:ee&&y(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&y(g.clearcoatRoughnessMap.channel),iridescenceMapUv:_t&&y(g.iridescenceMap.channel),iridescenceThicknessMapUv:Ot&&y(g.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&y(g.sheenColorMap.channel),sheenRoughnessMapUv:pt&&y(g.sheenRoughnessMap.channel),specularMapUv:Ht&&y(g.specularMap.channel),specularColorMapUv:Zt&&y(g.specularColorMap.channel),specularIntensityMapUv:me&&y(g.specularIntensityMap.channel),transmissionMapUv:G&&y(g.transmissionMap.channel),thicknessMapUv:mt&&y(g.thicknessMap.channel),alphaMapUv:ot&&y(g.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Wt||b),vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!O.attributes.uv&&(oe||ot),fog:!!L,useFog:g.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:g.flatShading===!0,sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:st,skinning:R.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:H,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ae,decodeVideoTexture:oe&&g.map.isVideoTexture===!0&&re.getTransfer(g.map.colorSpace)===fe,decodeVideoTextureEmissive:ae&&g.emissiveMap.isVideoTexture===!0&&re.getTransfer(g.emissiveMap.colorSpace)===fe,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===kn,flipSided:g.side===an,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Xt&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&g.extensions.multiDraw===!0||Ft)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return qe.vertexUv1s=c.has(1),qe.vertexUv2s=c.has(2),qe.vertexUv3s=c.has(3),c.clear(),qe}function p(g){let x=[];if(g.shaderID?x.push(g.shaderID):(x.push(g.customVertexShaderID),x.push(g.customFragmentShaderID)),g.defines!==void 0)for(let A in g.defines)x.push(A),x.push(g.defines[A]);return g.isRawShaderMaterial===!1&&(C(x,g),E(x,g),x.push(i.outputColorSpace)),x.push(g.customProgramCacheKey),x.join()}function C(g,x){g.push(x.precision),g.push(x.outputColorSpace),g.push(x.envMapMode),g.push(x.envMapCubeUVHeight),g.push(x.mapUv),g.push(x.alphaMapUv),g.push(x.lightMapUv),g.push(x.aoMapUv),g.push(x.bumpMapUv),g.push(x.normalMapUv),g.push(x.displacementMapUv),g.push(x.emissiveMapUv),g.push(x.metalnessMapUv),g.push(x.roughnessMapUv),g.push(x.anisotropyMapUv),g.push(x.clearcoatMapUv),g.push(x.clearcoatNormalMapUv),g.push(x.clearcoatRoughnessMapUv),g.push(x.iridescenceMapUv),g.push(x.iridescenceThicknessMapUv),g.push(x.sheenColorMapUv),g.push(x.sheenRoughnessMapUv),g.push(x.specularMapUv),g.push(x.specularColorMapUv),g.push(x.specularIntensityMapUv),g.push(x.transmissionMapUv),g.push(x.thicknessMapUv),g.push(x.combine),g.push(x.fogExp2),g.push(x.sizeAttenuation),g.push(x.morphTargetsCount),g.push(x.morphAttributeCount),g.push(x.numDirLights),g.push(x.numPointLights),g.push(x.numSpotLights),g.push(x.numSpotLightMaps),g.push(x.numHemiLights),g.push(x.numRectAreaLights),g.push(x.numDirLightShadows),g.push(x.numPointLightShadows),g.push(x.numSpotLightShadows),g.push(x.numSpotLightShadowsWithMaps),g.push(x.numLightProbes),g.push(x.shadowMapType),g.push(x.toneMapping),g.push(x.numClippingPlanes),g.push(x.numClipIntersection),g.push(x.depthPacking)}function E(g,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),g.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),g.push(a.mask)}function M(g){let x=_[g.type],A;if(x){let F=Qn[x];A=Cd.clone(F.uniforms)}else A=g.uniforms;return A}function z(g,x){let A;for(let F=0,R=u.length;F<R;F++){let L=u[F];if(L.cacheKey===x){A=L,++A.usedTimes;break}}return A===void 0&&(A=new Fg(i,x,g,r),u.push(A)),A}function D(g){if(--g.usedTimes===0){let x=u.indexOf(g);u[x]=u[u.length-1],u.pop(),g.destroy()}}function w(g){l.remove(g)}function N(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:z,releaseProgram:D,releaseShaderCache:w,programs:u,dispose:N}}function zg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function kg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function lu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function cu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,d,f,_,y,m){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:_,renderOrder:h.renderOrder,z:y,group:m},i[t]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=_,p.renderOrder=h.renderOrder,p.z=y,p.group=m),t++,p}function a(h,d,f,_,y,m){let p=o(h,d,f,_,y,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(h,d,f,_,y,m){let p=o(h,d,f,_,y,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(h,d){e.length>1&&e.sort(h||kg),n.length>1&&n.sort(d||lu),s.length>1&&s.sort(d||lu)}function u(){for(let h=t,d=i.length;h<d;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function Vg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new cu,i.set(n,[o])):s>=r.length?(o=new cu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Hg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new V,color:new jt};break;case"SpotLight":e={position:new V,direction:new V,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function Gg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Wg=0;function Xg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function qg(i){let t=new Hg,e=Gg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new V);let s=new V,r=new ye,o=new ye;function a(c){let u=0,h=0,d=0;for(let g=0;g<9;g++)n.probe[g].set(0,0,0);let f=0,_=0,y=0,m=0,p=0,C=0,E=0,M=0,z=0,D=0,w=0;c.sort(Xg);for(let g=0,x=c.length;g<x;g++){let A=c[g],F=A.color,R=A.intensity,L=A.distance,O=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)u+=F.r*R,h+=F.g*R,d+=F.b*R;else if(A.isLightProbe){for(let P=0;P<9;P++)n.probe[P].addScaledVector(A.sh.coefficients[P],R);w++}else if(A.isDirectionalLight){let P=t.get(A);if(P.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let k=A.shadow,v=e.get(A);v.shadowIntensity=k.intensity,v.shadowBias=k.bias,v.shadowNormalBias=k.normalBias,v.shadowRadius=k.radius,v.shadowMapSize=k.mapSize,n.directionalShadow[f]=v,n.directionalShadowMap[f]=O,n.directionalShadowMatrix[f]=A.shadow.matrix,C++}n.directional[f]=P,f++}else if(A.isSpotLight){let P=t.get(A);P.position.setFromMatrixPosition(A.matrixWorld),P.color.copy(F).multiplyScalar(R),P.distance=L,P.coneCos=Math.cos(A.angle),P.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),P.decay=A.decay,n.spot[y]=P;let k=A.shadow;if(A.map&&(n.spotLightMap[z]=A.map,z++,k.updateMatrices(A),A.castShadow&&D++),n.spotLightMatrix[y]=k.matrix,A.castShadow){let v=e.get(A);v.shadowIntensity=k.intensity,v.shadowBias=k.bias,v.shadowNormalBias=k.normalBias,v.shadowRadius=k.radius,v.shadowMapSize=k.mapSize,n.spotShadow[y]=v,n.spotShadowMap[y]=O,M++}y++}else if(A.isRectAreaLight){let P=t.get(A);P.color.copy(F).multiplyScalar(R),P.halfWidth.set(A.width*.5,0,0),P.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=P,m++}else if(A.isPointLight){let P=t.get(A);if(P.color.copy(A.color).multiplyScalar(A.intensity),P.distance=A.distance,P.decay=A.decay,A.castShadow){let k=A.shadow,v=e.get(A);v.shadowIntensity=k.intensity,v.shadowBias=k.bias,v.shadowNormalBias=k.normalBias,v.shadowRadius=k.radius,v.shadowMapSize=k.mapSize,v.shadowCameraNear=k.camera.near,v.shadowCameraFar=k.camera.far,n.pointShadow[_]=v,n.pointShadowMap[_]=O,n.pointShadowMatrix[_]=A.shadow.matrix,E++}n.point[_]=P,_++}else if(A.isHemisphereLight){let P=t.get(A);P.skyColor.copy(A.color).multiplyScalar(R),P.groundColor.copy(A.groundColor).multiplyScalar(R),n.hemi[p]=P,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let N=n.hash;(N.directionalLength!==f||N.pointLength!==_||N.spotLength!==y||N.rectAreaLength!==m||N.hemiLength!==p||N.numDirectionalShadows!==C||N.numPointShadows!==E||N.numSpotShadows!==M||N.numSpotMaps!==z||N.numLightProbes!==w)&&(n.directional.length=f,n.spot.length=y,n.rectArea.length=m,n.point.length=_,n.hemi.length=p,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=C,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=M+z-D,n.spotLightMap.length=z,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=w,N.directionalLength=f,N.pointLength=_,N.spotLength=y,N.rectAreaLength=m,N.hemiLength=p,N.numDirectionalShadows=C,N.numPointShadows=E,N.numSpotShadows=M,N.numSpotMaps=z,N.numLightProbes=w,n.version=Wg++)}function l(c,u){let h=0,d=0,f=0,_=0,y=0,m=u.matrixWorldInverse;for(let p=0,C=c.length;p<C;p++){let E=c[p];if(E.isDirectionalLight){let M=n.directional[h];M.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),h++}else if(E.isSpotLight){let M=n.spot[f];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),f++}else if(E.isRectAreaLight){let M=n.rectArea[_];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(E.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(E.width*.5,0,0),M.halfHeight.set(0,E.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),_++}else if(E.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(m),d++}else if(E.isHemisphereLight){let M=n.hemi[y];M.direction.setFromMatrixPosition(E.matrixWorld),M.direction.transformDirection(m),y++}}}return{setup:a,setupView:l,state:n}}function hu(i){let t=new qg(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Yg(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new hu(i),t.set(s,[a])):r>=o.length?(a=new hu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var $l=class extends vs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=td,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Kl=class extends vs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Zg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function $g(i,t,e){let n=new Ur,s=new Dt,r=new Dt,o=new Ce,a=new $l({depthPacking:ed}),l=new Kl,c={},u=e.maxTextureSize,h={[Gi]:an,[an]:Gi,[kn]:kn},d=new ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:Zg,fragmentShader:Jg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let _=new ln;_.setAttribute("position",new Cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new gn(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xu;let p=this.type;this.render=function(D,w,N){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||D.length===0)return;let g=i.getRenderTarget(),x=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Vi),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let R=p!==xi&&this.type===xi,L=p===xi&&this.type!==xi;for(let O=0,P=D.length;O<P;O++){let k=D[O],v=k.shadow;if(v===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(v.autoUpdate===!1&&v.needsUpdate===!1)continue;s.copy(v.mapSize);let T=v.getFrameExtents();if(s.multiply(T),r.copy(v.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/T.x),s.x=r.x*T.x,v.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/T.y),s.y=r.y*T.y,v.mapSize.y=r.y)),v.map===null||R===!0||L===!0){let Z=this.type!==xi?{minFilter:Hn,magFilter:Hn}:{};v.map!==null&&v.map.dispose(),v.map=new bi(s.x,s.y,Z),v.map.texture.name=k.name+".shadowMap",v.camera.updateProjectionMatrix()}i.setRenderTarget(v.map),i.clear();let U=v.getViewportCount();for(let Z=0;Z<U;Z++){let H=v.getViewport(Z);o.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),F.viewport(o),v.updateMatrices(k,Z),n=v.getFrustum(),M(w,N,v.camera,k,this.type)}v.isPointLightShadow!==!0&&this.type===xi&&C(v,N),v.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(g,x,A)};function C(D,w){let N=t.update(y);d.defines.VSM_SAMPLES!==D.blurSamples&&(d.defines.VSM_SAMPLES=D.blurSamples,f.defines.VSM_SAMPLES=D.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new bi(s.x,s.y)),d.uniforms.shadow_pass.value=D.map.texture,d.uniforms.resolution.value=D.mapSize,d.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(w,null,N,d,y,null),f.uniforms.shadow_pass.value=D.mapPass.texture,f.uniforms.resolution.value=D.mapSize,f.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(w,null,N,f,y,null)}function E(D,w,N,g){let x=null,A=N.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(A!==void 0)x=A;else if(x=N.isPointLight===!0?l:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let F=x.uuid,R=w.uuid,L=c[F];L===void 0&&(L={},c[F]=L);let O=L[R];O===void 0&&(O=x.clone(),L[R]=O,w.addEventListener("dispose",z)),x=O}if(x.visible=w.visible,x.wireframe=w.wireframe,g===xi?x.side=w.shadowSide!==null?w.shadowSide:w.side:x.side=w.shadowSide!==null?w.shadowSide:h[w.side],x.alphaMap=w.alphaMap,x.alphaTest=w.alphaTest,x.map=w.map,x.clipShadows=w.clipShadows,x.clippingPlanes=w.clippingPlanes,x.clipIntersection=w.clipIntersection,x.displacementMap=w.displacementMap,x.displacementScale=w.displacementScale,x.displacementBias=w.displacementBias,x.wireframeLinewidth=w.wireframeLinewidth,x.linewidth=w.linewidth,N.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let F=i.properties.get(x);F.light=N}return x}function M(D,w,N,g,x){if(D.visible===!1)return;if(D.layers.test(w.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&x===xi)&&(!D.frustumCulled||n.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,D.matrixWorld);let R=t.update(D),L=D.material;if(Array.isArray(L)){let O=R.groups;for(let P=0,k=O.length;P<k;P++){let v=O[P],T=L[v.materialIndex];if(T&&T.visible){let U=E(D,T,g,x);D.onBeforeShadow(i,D,w,N,R,U,v),i.renderBufferDirect(N,null,R,U,D,v),D.onAfterShadow(i,D,w,N,R,U,v)}}}else if(L.visible){let O=E(D,L,g,x);D.onBeforeShadow(i,D,w,N,R,O,null),i.renderBufferDirect(N,null,R,O,D,null),D.onAfterShadow(i,D,w,N,R,O,null)}}let F=D.children;for(let R=0,L=F.length;R<L;R++)M(F[R],w,N,g,x)}function z(D){D.target.removeEventListener("dispose",z);for(let N in c){let g=c[N],x=D.target.uuid;x in g&&(g[x].dispose(),delete g[x])}}}var Kg={[tl]:el,[nl]:rl,[il]:ol,[js]:sl,[el]:tl,[rl]:nl,[ol]:il,[sl]:js};function jg(i,t){function e(){let G=!1,mt=new Ce,et=null,ot=new Ce(0,0,0,0);return{setMask:function(vt){et!==vt&&!G&&(i.colorMask(vt,vt,vt,vt),et=vt)},setLocked:function(vt){G=vt},setClear:function(vt,gt,Xt,Ae,qe){qe===!0&&(vt*=Ae,gt*=Ae,Xt*=Ae),mt.set(vt,gt,Xt,Ae),ot.equals(mt)===!1&&(i.clearColor(vt,gt,Xt,Ae),ot.copy(mt))},reset:function(){G=!1,et=null,ot.set(-1,0,0,0)}}}function n(){let G=!1,mt=!1,et=null,ot=null,vt=null;return{setReversed:function(gt){if(mt!==gt){let Xt=t.get("EXT_clip_control");mt?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT);let Ae=vt;vt=null,this.setClear(Ae)}mt=gt},getReversed:function(){return mt},setTest:function(gt){gt?it(i.DEPTH_TEST):st(i.DEPTH_TEST)},setMask:function(gt){et!==gt&&!G&&(i.depthMask(gt),et=gt)},setFunc:function(gt){if(mt&&(gt=Kg[gt]),ot!==gt){switch(gt){case tl:i.depthFunc(i.NEVER);break;case el:i.depthFunc(i.ALWAYS);break;case nl:i.depthFunc(i.LESS);break;case js:i.depthFunc(i.LEQUAL);break;case il:i.depthFunc(i.EQUAL);break;case sl:i.depthFunc(i.GEQUAL);break;case rl:i.depthFunc(i.GREATER);break;case ol:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=gt}},setLocked:function(gt){G=gt},setClear:function(gt){vt!==gt&&(mt&&(gt=1-gt),i.clearDepth(gt),vt=gt)},reset:function(){G=!1,et=null,ot=null,vt=null,mt=!1}}}function s(){let G=!1,mt=null,et=null,ot=null,vt=null,gt=null,Xt=null,Ae=null,qe=null;return{setTest:function(ue){G||(ue?it(i.STENCIL_TEST):st(i.STENCIL_TEST))},setMask:function(ue){mt!==ue&&!G&&(i.stencilMask(ue),mt=ue)},setFunc:function(ue,Un,hi){(et!==ue||ot!==Un||vt!==hi)&&(i.stencilFunc(ue,Un,hi),et=ue,ot=Un,vt=hi)},setOp:function(ue,Un,hi){(gt!==ue||Xt!==Un||Ae!==hi)&&(i.stencilOp(ue,Un,hi),gt=ue,Xt=Un,Ae=hi)},setLocked:function(ue){G=ue},setClear:function(ue){qe!==ue&&(i.clearStencil(ue),qe=ue)},reset:function(){G=!1,mt=null,et=null,ot=null,vt=null,gt=null,Xt=null,Ae=null,qe=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,f=[],_=null,y=!1,m=null,p=null,C=null,E=null,M=null,z=null,D=null,w=new jt(0,0,0),N=0,g=!1,x=null,A=null,F=null,R=null,L=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,k=0,v=i.getParameter(i.VERSION);v.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(v)[1]),P=k>=1):v.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(v)[1]),P=k>=2);let T=null,U={},Z=i.getParameter(i.SCISSOR_BOX),H=i.getParameter(i.VIEWPORT),lt=new Ce().fromArray(Z),B=new Ce().fromArray(H);function Y(G,mt,et,ot){let vt=new Uint8Array(4),gt=i.createTexture();i.bindTexture(G,gt),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xt=0;Xt<et;Xt++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D(mt+Xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return gt}let $={};$[i.TEXTURE_2D]=Y(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=Y(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=Y(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=Y(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),it(i.DEPTH_TEST),o.setFunc(js),Gt(!1),Wt(dh),it(i.CULL_FACE),W(Vi);function it(G){u[G]!==!0&&(i.enable(G),u[G]=!0)}function st(G){u[G]!==!1&&(i.disable(G),u[G]=!1)}function bt(G,mt){return h[G]!==mt?(i.bindFramebuffer(G,mt),h[G]=mt,G===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=mt),G===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=mt),!0):!1}function Ft(G,mt){let et=f,ot=!1;if(G){et=d.get(mt),et===void 0&&(et=[],d.set(mt,et));let vt=G.textures;if(et.length!==vt.length||et[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,Xt=vt.length;gt<Xt;gt++)et[gt]=i.COLOR_ATTACHMENT0+gt;et.length=vt.length,ot=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,ot=!0);ot&&i.drawBuffers(et)}function oe(G){return _!==G?(i.useProgram(G),_=G,!0):!1}let Yt={[fs]:i.FUNC_ADD,[Af]:i.FUNC_SUBTRACT,[Cf]:i.FUNC_REVERSE_SUBTRACT};Yt[Rf]=i.MIN,Yt[If]=i.MAX;let se={[Pf]:i.ZERO,[Lf]:i.ONE,[Df]:i.SRC_COLOR,[ja]:i.SRC_ALPHA,[zf]:i.SRC_ALPHA_SATURATE,[Of]:i.DST_COLOR,[Nf]:i.DST_ALPHA,[Uf]:i.ONE_MINUS_SRC_COLOR,[Qa]:i.ONE_MINUS_SRC_ALPHA,[Bf]:i.ONE_MINUS_DST_COLOR,[Ff]:i.ONE_MINUS_DST_ALPHA,[kf]:i.CONSTANT_COLOR,[Vf]:i.ONE_MINUS_CONSTANT_COLOR,[Hf]:i.CONSTANT_ALPHA,[Gf]:i.ONE_MINUS_CONSTANT_ALPHA};function W(G,mt,et,ot,vt,gt,Xt,Ae,qe,ue){if(G===Vi){y===!0&&(st(i.BLEND),y=!1);return}if(y===!1&&(it(i.BLEND),y=!0),G!==Ef){if(G!==m||ue!==g){if((p!==fs||M!==fs)&&(i.blendEquation(i.FUNC_ADD),p=fs,M=fs),ue)switch(G){case Zs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ro:i.blendFunc(i.ONE,i.ONE);break;case ph:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ro:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ph:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}C=null,E=null,z=null,D=null,w.set(0,0,0),N=0,m=G,g=ue}return}vt=vt||mt,gt=gt||et,Xt=Xt||ot,(mt!==p||vt!==M)&&(i.blendEquationSeparate(Yt[mt],Yt[vt]),p=mt,M=vt),(et!==C||ot!==E||gt!==z||Xt!==D)&&(i.blendFuncSeparate(se[et],se[ot],se[gt],se[Xt]),C=et,E=ot,z=gt,D=Xt),(Ae.equals(w)===!1||qe!==N)&&(i.blendColor(Ae.r,Ae.g,Ae.b,qe),w.copy(Ae),N=qe),m=G,g=!1}function Ue(G,mt){G.side===kn?st(i.CULL_FACE):it(i.CULL_FACE);let et=G.side===an;mt&&(et=!et),Gt(et),G.blending===Zs&&G.transparent===!1?W(Vi):W(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let ot=G.stencilWrite;a.setTest(ot),ot&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),ae(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?it(i.SAMPLE_ALPHA_TO_COVERAGE):st(i.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(G){x!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),x=G)}function Wt(G){G!==Sf?(it(i.CULL_FACE),G!==A&&(G===dh?i.cullFace(i.BACK):G===wf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):st(i.CULL_FACE),A=G}function Lt(G){G!==F&&(P&&i.lineWidth(G),F=G)}function ae(G,mt,et){G?(it(i.POLYGON_OFFSET_FILL),(R!==mt||L!==et)&&(i.polygonOffset(mt,et),R=mt,L=et)):st(i.POLYGON_OFFSET_FILL)}function At(G){G?it(i.SCISSOR_TEST):st(i.SCISSOR_TEST)}function I(G){G===void 0&&(G=i.TEXTURE0+O-1),T!==G&&(i.activeTexture(G),T=G)}function b(G,mt,et){et===void 0&&(T===null?et=i.TEXTURE0+O-1:et=T);let ot=U[et];ot===void 0&&(ot={type:void 0,texture:void 0},U[et]=ot),(ot.type!==G||ot.texture!==mt)&&(T!==et&&(i.activeTexture(et),T=et),i.bindTexture(G,mt||$[G]),ot.type=G,ot.texture=mt)}function J(){let G=U[T];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function rt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function at(){try{i.compressedTexImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function nt(){try{i.texSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Tt(){try{i.texSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ft(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function yt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ee(){try{i.texStorage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ct(){try{i.texStorage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function _t(){try{i.texImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ot(){try{i.texImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ct(G){lt.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),lt.copy(G))}function pt(G){B.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),B.copy(G))}function Ht(G,mt){let et=c.get(mt);et===void 0&&(et=new WeakMap,c.set(mt,et));let ot=et.get(G);ot===void 0&&(ot=i.getUniformBlockIndex(mt,G.name),et.set(G,ot))}function Zt(G,mt){let ot=c.get(mt).get(G);l.get(mt)!==ot&&(i.uniformBlockBinding(mt,ot,G.__bindingPointIndex),l.set(mt,ot))}function me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},T=null,U={},h={},d=new WeakMap,f=[],_=null,y=!1,m=null,p=null,C=null,E=null,M=null,z=null,D=null,w=new jt(0,0,0),N=0,g=!1,x=null,A=null,F=null,R=null,L=null,lt.set(0,0,i.canvas.width,i.canvas.height),B.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:it,disable:st,bindFramebuffer:bt,drawBuffers:Ft,useProgram:oe,setBlending:W,setMaterial:Ue,setFlipSided:Gt,setCullFace:Wt,setLineWidth:Lt,setPolygonOffset:ae,setScissorTest:At,activeTexture:I,bindTexture:b,unbindTexture:J,compressedTexImage2D:rt,compressedTexImage3D:at,texImage2D:_t,texImage3D:Ot,updateUBOMapping:Ht,uniformBlockBinding:Zt,texStorage2D:ee,texStorage3D:ct,texSubImage2D:nt,texSubImage3D:Tt,compressedTexSubImage2D:ft,compressedTexSubImage3D:yt,scissor:Ct,viewport:pt,reset:me}}function uu(i,t,e,n){let s=Qg(n);switch(e){case bu:return i*t;case wu:return i*t;case Tu:return i*t*2;case Eu:return i*t/s.components*s.byteLength;case Ec:return i*t/s.components*s.byteLength;case Au:return i*t*2/s.components*s.byteLength;case Ac:return i*t*2/s.components*s.byteLength;case Su:return i*t*3/s.components*s.byteLength;case Vn:return i*t*4/s.components*s.byteLength;case Cc:return i*t*4/s.components*s.byteLength;case wo:case To:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Eo:case Ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fl:case pl:return Math.max(i,16)*Math.max(t,8)/4;case ul:case dl:return Math.max(i,8)*Math.max(t,8)/2;case ml:case gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _l:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case yl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case bl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case wl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Tl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case El:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Al:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Il:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Pl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Co:case Ll:case Dl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Cu:case Ul:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Nl:case Fl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Qg(i){switch(i){case Mi:case vu:return{byteLength:1,components:1};case Pr:case yu:case Fr:return{byteLength:2,components:1};case wc:case Tc:return{byteLength:2,components:4};case xs:case Sc:case _i:return{byteLength:4,components:1};case Mu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function tx(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Dt,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(I,b){return f?new OffscreenCanvas(I,b):Lo("canvas")}function y(I,b,J){let rt=1,at=At(I);if((at.width>J||at.height>J)&&(rt=J/Math.max(at.width,at.height)),rt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let nt=Math.floor(rt*at.width),Tt=Math.floor(rt*at.height);h===void 0&&(h=_(nt,Tt));let ft=b?_(nt,Tt):h;return ft.width=nt,ft.height=Tt,ft.getContext("2d").drawImage(I,0,0,nt,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+nt+"x"+Tt+")."),ft}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function C(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(I,b,J,rt,at=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let nt=b;if(b===i.RED&&(J===i.FLOAT&&(nt=i.R32F),J===i.HALF_FLOAT&&(nt=i.R16F),J===i.UNSIGNED_BYTE&&(nt=i.R8)),b===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(nt=i.R8UI),J===i.UNSIGNED_SHORT&&(nt=i.R16UI),J===i.UNSIGNED_INT&&(nt=i.R32UI),J===i.BYTE&&(nt=i.R8I),J===i.SHORT&&(nt=i.R16I),J===i.INT&&(nt=i.R32I)),b===i.RG&&(J===i.FLOAT&&(nt=i.RG32F),J===i.HALF_FLOAT&&(nt=i.RG16F),J===i.UNSIGNED_BYTE&&(nt=i.RG8)),b===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(nt=i.RG8UI),J===i.UNSIGNED_SHORT&&(nt=i.RG16UI),J===i.UNSIGNED_INT&&(nt=i.RG32UI),J===i.BYTE&&(nt=i.RG8I),J===i.SHORT&&(nt=i.RG16I),J===i.INT&&(nt=i.RG32I)),b===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),J===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),J===i.UNSIGNED_INT&&(nt=i.RGB32UI),J===i.BYTE&&(nt=i.RGB8I),J===i.SHORT&&(nt=i.RGB16I),J===i.INT&&(nt=i.RGB32I)),b===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),J===i.UNSIGNED_INT&&(nt=i.RGBA32UI),J===i.BYTE&&(nt=i.RGBA8I),J===i.SHORT&&(nt=i.RGBA16I),J===i.INT&&(nt=i.RGBA32I)),b===i.RGB&&J===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),b===i.RGBA){let Tt=at?na:re.getTransfer(rt);J===i.FLOAT&&(nt=i.RGBA32F),J===i.HALF_FLOAT&&(nt=i.RGBA16F),J===i.UNSIGNED_BYTE&&(nt=Tt===fe?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function M(I,b){let J;return I?b===null||b===xs||b===er?J=i.DEPTH24_STENCIL8:b===_i?J=i.DEPTH32F_STENCIL8:b===Pr&&(J=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===xs||b===er?J=i.DEPTH_COMPONENT24:b===_i?J=i.DEPTH_COMPONENT32F:b===Pr&&(J=i.DEPTH_COMPONENT16),J}function z(I,b){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Hn&&I.minFilter!==ti?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function D(I){let b=I.target;b.removeEventListener("dispose",D),N(b),b.isVideoTexture&&u.delete(b)}function w(I){let b=I.target;b.removeEventListener("dispose",w),x(b)}function N(I){let b=n.get(I);if(b.__webglInit===void 0)return;let J=I.source,rt=d.get(J);if(rt){let at=rt[b.__cacheKey];at.usedTimes--,at.usedTimes===0&&g(I),Object.keys(rt).length===0&&d.delete(J)}n.remove(I)}function g(I){let b=n.get(I);i.deleteTexture(b.__webglTexture);let J=I.source,rt=d.get(J);delete rt[b.__cacheKey],o.memory.textures--}function x(I){let b=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(b.__webglFramebuffer[rt]))for(let at=0;at<b.__webglFramebuffer[rt].length;at++)i.deleteFramebuffer(b.__webglFramebuffer[rt][at]);else i.deleteFramebuffer(b.__webglFramebuffer[rt]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[rt])}else{if(Array.isArray(b.__webglFramebuffer))for(let rt=0;rt<b.__webglFramebuffer.length;rt++)i.deleteFramebuffer(b.__webglFramebuffer[rt]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let rt=0;rt<b.__webglColorRenderbuffer.length;rt++)b.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[rt]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let J=I.textures;for(let rt=0,at=J.length;rt<at;rt++){let nt=n.get(J[rt]);nt.__webglTexture&&(i.deleteTexture(nt.__webglTexture),o.memory.textures--),n.remove(J[rt])}n.remove(I)}let A=0;function F(){A=0}function R(){let I=A;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),A+=1,I}function L(I){let b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function O(I,b){let J=n.get(I);if(I.isVideoTexture&&Lt(I),I.isRenderTargetTexture===!1&&I.version>0&&J.__version!==I.version){let rt=I.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{B(J,I,b);return}}e.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+b)}function P(I,b){let J=n.get(I);if(I.version>0&&J.__version!==I.version){B(J,I,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+b)}function k(I,b){let J=n.get(I);if(I.version>0&&J.__version!==I.version){B(J,I,b);return}e.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+b)}function v(I,b){let J=n.get(I);if(I.version>0&&J.__version!==I.version){Y(J,I,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+b)}let T={[cl]:i.REPEAT,[ms]:i.CLAMP_TO_EDGE,[hl]:i.MIRRORED_REPEAT},U={[Hn]:i.NEAREST,[Qf]:i.NEAREST_MIPMAP_NEAREST,[to]:i.NEAREST_MIPMAP_LINEAR,[ti]:i.LINEAR,[_a]:i.LINEAR_MIPMAP_NEAREST,[gs]:i.LINEAR_MIPMAP_LINEAR},Z={[id]:i.NEVER,[cd]:i.ALWAYS,[sd]:i.LESS,[Iu]:i.LEQUAL,[rd]:i.EQUAL,[ld]:i.GEQUAL,[od]:i.GREATER,[ad]:i.NOTEQUAL};function H(I,b){if(b.type===_i&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===ti||b.magFilter===_a||b.magFilter===to||b.magFilter===gs||b.minFilter===ti||b.minFilter===_a||b.minFilter===to||b.minFilter===gs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,T[b.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,T[b.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,T[b.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,U[b.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,U[b.minFilter]),b.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Z[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Hn||b.minFilter!==to&&b.minFilter!==gs||b.type===_i&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function lt(I,b){let J=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",D));let rt=b.source,at=d.get(rt);at===void 0&&(at={},d.set(rt,at));let nt=L(b);if(nt!==I.__cacheKey){at[nt]===void 0&&(at[nt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,J=!0),at[nt].usedTimes++;let Tt=at[I.__cacheKey];Tt!==void 0&&(at[I.__cacheKey].usedTimes--,Tt.usedTimes===0&&g(b)),I.__cacheKey=nt,I.__webglTexture=at[nt].texture}return J}function B(I,b,J){let rt=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(rt=i.TEXTURE_3D);let at=lt(I,b),nt=b.source;e.bindTexture(rt,I.__webglTexture,i.TEXTURE0+J);let Tt=n.get(nt);if(nt.version!==Tt.__version||at===!0){e.activeTexture(i.TEXTURE0+J);let ft=re.getPrimaries(re.workingColorSpace),yt=b.colorSpace===ki?null:re.getPrimaries(b.colorSpace),ee=b.colorSpace===ki||ft===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let ct=y(b.image,!1,s.maxTextureSize);ct=ae(b,ct);let _t=r.convert(b.format,b.colorSpace),Ot=r.convert(b.type),Ct=E(b.internalFormat,_t,Ot,b.colorSpace,b.isVideoTexture);H(rt,b);let pt,Ht=b.mipmaps,Zt=b.isVideoTexture!==!0,me=Tt.__version===void 0||at===!0,G=nt.dataReady,mt=z(b,ct);if(b.isDepthTexture)Ct=M(b.format===nr,b.type),me&&(Zt?e.texStorage2D(i.TEXTURE_2D,1,Ct,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,Ct,ct.width,ct.height,0,_t,Ot,null));else if(b.isDataTexture)if(Ht.length>0){Zt&&me&&e.texStorage2D(i.TEXTURE_2D,mt,Ct,Ht[0].width,Ht[0].height);for(let et=0,ot=Ht.length;et<ot;et++)pt=Ht[et],Zt?G&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,pt.width,pt.height,_t,Ot,pt.data):e.texImage2D(i.TEXTURE_2D,et,Ct,pt.width,pt.height,0,_t,Ot,pt.data);b.generateMipmaps=!1}else Zt?(me&&e.texStorage2D(i.TEXTURE_2D,mt,Ct,ct.width,ct.height),G&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct.width,ct.height,_t,Ot,ct.data)):e.texImage2D(i.TEXTURE_2D,0,Ct,ct.width,ct.height,0,_t,Ot,ct.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Zt&&me&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,Ct,Ht[0].width,Ht[0].height,ct.depth);for(let et=0,ot=Ht.length;et<ot;et++)if(pt=Ht[et],b.format!==Vn)if(_t!==null)if(Zt){if(G)if(b.layerUpdates.size>0){let vt=uu(pt.width,pt.height,b.format,b.type);for(let gt of b.layerUpdates){let Xt=pt.data.subarray(gt*vt/pt.data.BYTES_PER_ELEMENT,(gt+1)*vt/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,gt,pt.width,pt.height,1,_t,Xt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,pt.width,pt.height,ct.depth,_t,pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,Ct,pt.width,pt.height,ct.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Zt?G&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,pt.width,pt.height,ct.depth,_t,Ot,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,Ct,pt.width,pt.height,ct.depth,0,_t,Ot,pt.data)}else{Zt&&me&&e.texStorage2D(i.TEXTURE_2D,mt,Ct,Ht[0].width,Ht[0].height);for(let et=0,ot=Ht.length;et<ot;et++)pt=Ht[et],b.format!==Vn?_t!==null?Zt?G&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,pt.width,pt.height,_t,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,et,Ct,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Zt?G&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,pt.width,pt.height,_t,Ot,pt.data):e.texImage2D(i.TEXTURE_2D,et,Ct,pt.width,pt.height,0,_t,Ot,pt.data)}else if(b.isDataArrayTexture)if(Zt){if(me&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,Ct,ct.width,ct.height,ct.depth),G)if(b.layerUpdates.size>0){let et=uu(ct.width,ct.height,b.format,b.type);for(let ot of b.layerUpdates){let vt=ct.data.subarray(ot*et/ct.data.BYTES_PER_ELEMENT,(ot+1)*et/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,ct.width,ct.height,1,_t,Ot,vt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,_t,Ot,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ct,ct.width,ct.height,ct.depth,0,_t,Ot,ct.data);else if(b.isData3DTexture)Zt?(me&&e.texStorage3D(i.TEXTURE_3D,mt,Ct,ct.width,ct.height,ct.depth),G&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,_t,Ot,ct.data)):e.texImage3D(i.TEXTURE_3D,0,Ct,ct.width,ct.height,ct.depth,0,_t,Ot,ct.data);else if(b.isFramebufferTexture){if(me)if(Zt)e.texStorage2D(i.TEXTURE_2D,mt,Ct,ct.width,ct.height);else{let et=ct.width,ot=ct.height;for(let vt=0;vt<mt;vt++)e.texImage2D(i.TEXTURE_2D,vt,Ct,et,ot,0,_t,Ot,null),et>>=1,ot>>=1}}else if(Ht.length>0){if(Zt&&me){let et=At(Ht[0]);e.texStorage2D(i.TEXTURE_2D,mt,Ct,et.width,et.height)}for(let et=0,ot=Ht.length;et<ot;et++)pt=Ht[et],Zt?G&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,_t,Ot,pt):e.texImage2D(i.TEXTURE_2D,et,Ct,_t,Ot,pt);b.generateMipmaps=!1}else if(Zt){if(me){let et=At(ct);e.texStorage2D(i.TEXTURE_2D,mt,Ct,et.width,et.height)}G&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t,Ot,ct)}else e.texImage2D(i.TEXTURE_2D,0,Ct,_t,Ot,ct);m(b)&&p(rt),Tt.__version=nt.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function Y(I,b,J){if(b.image.length!==6)return;let rt=lt(I,b),at=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+J);let nt=n.get(at);if(at.version!==nt.__version||rt===!0){e.activeTexture(i.TEXTURE0+J);let Tt=re.getPrimaries(re.workingColorSpace),ft=b.colorSpace===ki?null:re.getPrimaries(b.colorSpace),yt=b.colorSpace===ki||Tt===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let ee=b.isCompressedTexture||b.image[0].isCompressedTexture,ct=b.image[0]&&b.image[0].isDataTexture,_t=[];for(let ot=0;ot<6;ot++)!ee&&!ct?_t[ot]=y(b.image[ot],!0,s.maxCubemapSize):_t[ot]=ct?b.image[ot].image:b.image[ot],_t[ot]=ae(b,_t[ot]);let Ot=_t[0],Ct=r.convert(b.format,b.colorSpace),pt=r.convert(b.type),Ht=E(b.internalFormat,Ct,pt,b.colorSpace),Zt=b.isVideoTexture!==!0,me=nt.__version===void 0||rt===!0,G=at.dataReady,mt=z(b,Ot);H(i.TEXTURE_CUBE_MAP,b);let et;if(ee){Zt&&me&&e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Ht,Ot.width,Ot.height);for(let ot=0;ot<6;ot++){et=_t[ot].mipmaps;for(let vt=0;vt<et.length;vt++){let gt=et[vt];b.format!==Vn?Ct!==null?Zt?G&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,vt,0,0,gt.width,gt.height,Ct,gt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,vt,Ht,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,vt,0,0,gt.width,gt.height,Ct,pt,gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,vt,Ht,gt.width,gt.height,0,Ct,pt,gt.data)}}}else{if(et=b.mipmaps,Zt&&me){et.length>0&&mt++;let ot=At(_t[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Ht,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(ct){Zt?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,_t[ot].width,_t[ot].height,Ct,pt,_t[ot].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Ht,_t[ot].width,_t[ot].height,0,Ct,pt,_t[ot].data);for(let vt=0;vt<et.length;vt++){let Xt=et[vt].image[ot].image;Zt?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,vt+1,0,0,Xt.width,Xt.height,Ct,pt,Xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,vt+1,Ht,Xt.width,Xt.height,0,Ct,pt,Xt.data)}}else{Zt?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Ct,pt,_t[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Ht,Ct,pt,_t[ot]);for(let vt=0;vt<et.length;vt++){let gt=et[vt];Zt?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,vt+1,0,0,Ct,pt,gt.image[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,vt+1,Ht,Ct,pt,gt.image[ot])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),nt.__version=at.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function $(I,b,J,rt,at,nt){let Tt=r.convert(J.format,J.colorSpace),ft=r.convert(J.type),yt=E(J.internalFormat,Tt,ft,J.colorSpace),ee=n.get(b),ct=n.get(J);if(ct.__renderTarget=b,!ee.__hasExternalTextures){let _t=Math.max(1,b.width>>nt),Ot=Math.max(1,b.height>>nt);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,nt,yt,_t,Ot,b.depth,0,Tt,ft,null):e.texImage2D(at,nt,yt,_t,Ot,0,Tt,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Wt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,at,ct.__webglTexture,0,Gt(b)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,at,ct.__webglTexture,nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function it(I,b,J){if(i.bindRenderbuffer(i.RENDERBUFFER,I),b.depthBuffer){let rt=b.depthTexture,at=rt&&rt.isDepthTexture?rt.type:null,nt=M(b.stencilBuffer,at),Tt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=Gt(b);Wt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft,nt,b.width,b.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,nt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,nt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,I)}else{let rt=b.textures;for(let at=0;at<rt.length;at++){let nt=rt[at],Tt=r.convert(nt.format,nt.colorSpace),ft=r.convert(nt.type),yt=E(nt.internalFormat,Tt,ft,nt.colorSpace),ee=Gt(b);J&&Wt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,yt,b.width,b.height):Wt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee,yt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,yt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function st(I,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let rt=n.get(b.depthTexture);rt.__renderTarget=b,(!rt.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),O(b.depthTexture,0);let at=rt.__webglTexture,nt=Gt(b);if(b.depthTexture.format===Js)Wt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0);else if(b.depthTexture.format===nr)Wt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function bt(I){let b=n.get(I),J=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){let rt=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),rt){let at=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,rt.removeEventListener("dispose",at)};rt.addEventListener("dispose",at),b.__depthDisposeCallback=at}b.__boundDepthTexture=rt}if(I.depthTexture&&!b.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");st(b.__webglFramebuffer,I)}else if(J){b.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[rt]),b.__webglDepthbuffer[rt]===void 0)b.__webglDepthbuffer[rt]=i.createRenderbuffer(),it(b.__webglDepthbuffer[rt],I,!1);else{let at=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=b.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,nt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),it(b.__webglDepthbuffer,I,!1);else{let rt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,at)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ft(I,b,J){let rt=n.get(I);b!==void 0&&$(rt.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&bt(I)}function oe(I){let b=I.texture,J=n.get(I),rt=n.get(b);I.addEventListener("dispose",w);let at=I.textures,nt=I.isWebGLCubeRenderTarget===!0,Tt=at.length>1;if(Tt||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=b.version,o.memory.textures++),nt){J.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(b.mipmaps&&b.mipmaps.length>0){J.__webglFramebuffer[ft]=[];for(let yt=0;yt<b.mipmaps.length;yt++)J.__webglFramebuffer[ft][yt]=i.createFramebuffer()}else J.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){J.__webglFramebuffer=[];for(let ft=0;ft<b.mipmaps.length;ft++)J.__webglFramebuffer[ft]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Tt)for(let ft=0,yt=at.length;ft<yt;ft++){let ee=n.get(at[ft]);ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&Wt(I)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let ft=0;ft<at.length;ft++){let yt=at[ft];J.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[ft]);let ee=r.convert(yt.format,yt.colorSpace),ct=r.convert(yt.type),_t=E(yt.internalFormat,ee,ct,yt.colorSpace,I.isXRRenderTarget===!0),Ot=Gt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,_t,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,J.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),it(J.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(nt){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),H(i.TEXTURE_CUBE_MAP,b);for(let ft=0;ft<6;ft++)if(b.mipmaps&&b.mipmaps.length>0)for(let yt=0;yt<b.mipmaps.length;yt++)$(J.__webglFramebuffer[ft][yt],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,yt);else $(J.__webglFramebuffer[ft],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);m(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let ft=0,yt=at.length;ft<yt;ft++){let ee=at[ft],ct=n.get(ee);e.bindTexture(i.TEXTURE_2D,ct.__webglTexture),H(i.TEXTURE_2D,ee),$(J.__webglFramebuffer,I,ee,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,0),m(ee)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ft=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,rt.__webglTexture),H(ft,b),b.mipmaps&&b.mipmaps.length>0)for(let yt=0;yt<b.mipmaps.length;yt++)$(J.__webglFramebuffer[yt],I,b,i.COLOR_ATTACHMENT0,ft,yt);else $(J.__webglFramebuffer,I,b,i.COLOR_ATTACHMENT0,ft,0);m(b)&&p(ft),e.unbindTexture()}I.depthBuffer&&bt(I)}function Yt(I){let b=I.textures;for(let J=0,rt=b.length;J<rt;J++){let at=b[J];if(m(at)){let nt=C(I),Tt=n.get(at).__webglTexture;e.bindTexture(nt,Tt),p(nt),e.unbindTexture()}}}let se=[],W=[];function Ue(I){if(I.samples>0){if(Wt(I)===!1){let b=I.textures,J=I.width,rt=I.height,at=i.COLOR_BUFFER_BIT,nt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=n.get(I),ft=b.length>1;if(ft)for(let yt=0;yt<b.length;yt++)e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let yt=0;yt<b.length;yt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[yt]);let ee=n.get(b[yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ee,0)}i.blitFramebuffer(0,0,J,rt,0,0,J,rt,at,i.NEAREST),l===!0&&(se.length=0,W.length=0,se.push(i.COLOR_ATTACHMENT0+yt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(se.push(nt),W.push(nt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,W)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,se))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let yt=0;yt<b.length;yt++){e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[yt]);let ee=n.get(b[yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,ee,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let b=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Gt(I){return Math.min(s.maxSamples,I.samples)}function Wt(I){let b=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Lt(I){let b=o.render.frame;u.get(I)!==b&&(u.set(I,b),I.update())}function ae(I,b){let J=I.colorSpace,rt=I.format,at=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||J!==ar&&J!==ki&&(re.getTransfer(J)===fe?(rt!==Vn||at!==Mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),b}function At(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=R,this.resetTextureUnits=F,this.setTexture2D=O,this.setTexture2DArray=P,this.setTexture3D=k,this.setTextureCube=v,this.rebindTextures=Ft,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=Yt,this.updateMultisampleRenderTarget=Ue,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=$,this.useMultisampledRTT=Wt}function ex(i,t){function e(n,s=ki){let r,o=re.getTransfer(s);if(n===Mi)return i.UNSIGNED_BYTE;if(n===wc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Tc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Mu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vu)return i.BYTE;if(n===yu)return i.SHORT;if(n===Pr)return i.UNSIGNED_SHORT;if(n===Sc)return i.INT;if(n===xs)return i.UNSIGNED_INT;if(n===_i)return i.FLOAT;if(n===Fr)return i.HALF_FLOAT;if(n===bu)return i.ALPHA;if(n===Su)return i.RGB;if(n===Vn)return i.RGBA;if(n===wu)return i.LUMINANCE;if(n===Tu)return i.LUMINANCE_ALPHA;if(n===Js)return i.DEPTH_COMPONENT;if(n===nr)return i.DEPTH_STENCIL;if(n===Eu)return i.RED;if(n===Ec)return i.RED_INTEGER;if(n===Au)return i.RG;if(n===Ac)return i.RG_INTEGER;if(n===Cc)return i.RGBA_INTEGER;if(n===wo||n===To||n===Eo||n===Ao)if(o===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ao)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ul||n===fl||n===dl||n===pl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ul)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ml||n===gl||n===xl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ml||n===gl)return o===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===xl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===_l||n===vl||n===yl||n===Ml||n===bl||n===Sl||n===wl||n===Tl||n===El||n===Al||n===Cl||n===Rl||n===Il||n===Pl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_l)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ml)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Sl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Tl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===El)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Al)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Cl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Rl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Il)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Pl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Co||n===Ll||n===Dl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Co)return o===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cu||n===Ul||n===Nl||n===Fl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Co)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Nl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===er?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var jl=class extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},on=class extends Qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},nx={type:"move"},Cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new on,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new on,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new on,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,_=.005;c.inputState.pinching&&d>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(nx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new on;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ix=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Ql=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new xn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ni({vertexShader:ix,fragmentShader:sx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new gn(new sr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tc=class extends Wi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,_=null,y=new Ql,m=e.getContextAttributes(),p=null,C=null,E=[],M=[],z=new Dt,D=null,w=new je;w.viewport=new Ce;let N=new je;N.viewport=new Ce;let g=[w,N],x=new jl,A=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let Y=E[B];return Y===void 0&&(Y=new Cr,E[B]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(B){let Y=E[B];return Y===void 0&&(Y=new Cr,E[B]=Y),Y.getGripSpace()},this.getHand=function(B){let Y=E[B];return Y===void 0&&(Y=new Cr,E[B]=Y),Y.getHandSpace()};function R(B){let Y=M.indexOf(B.inputSource);if(Y===-1)return;let $=E[Y];$!==void 0&&($.update(B.inputSource,B.frame,c||o),$.dispatchEvent({type:B.type,data:B.inputSource}))}function L(){s.removeEventListener("select",R),s.removeEventListener("selectstart",R),s.removeEventListener("selectend",R),s.removeEventListener("squeeze",R),s.removeEventListener("squeezestart",R),s.removeEventListener("squeezeend",R),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",O);for(let B=0;B<E.length;B++){let Y=M[B];Y!==null&&(M[B]=null,E[B].disconnect(Y))}A=null,F=null,y.reset(),t.setRenderTarget(p),f=null,d=null,h=null,s=null,C=null,lt.stop(),n.isPresenting=!1,t.setPixelRatio(D),t.setSize(z.width,z.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",R),s.addEventListener("selectstart",R),s.addEventListener("selectend",R),s.addEventListener("squeeze",R),s.addEventListener("squeezestart",R),s.addEventListener("squeezeend",R),s.addEventListener("end",L),s.addEventListener("inputsourceschange",O),m.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(z),s.renderState.layers===void 0){let Y={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Y),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),C=new bi(f.framebufferWidth,f.framebufferHeight,{format:Vn,type:Mi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let Y=null,$=null,it=null;m.depth&&(it=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Y=m.stencil?nr:Js,$=m.stencil?er:xs);let st={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};h=new XRWebGLBinding(s,e),d=h.createProjectionLayer(st),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),C=new bi(d.textureWidth,d.textureHeight,{format:Vn,type:Mi,depthTexture:new Ho(d.textureWidth,d.textureHeight,$,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),lt.setContext(s),lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function O(B){for(let Y=0;Y<B.removed.length;Y++){let $=B.removed[Y],it=M.indexOf($);it>=0&&(M[it]=null,E[it].disconnect($))}for(let Y=0;Y<B.added.length;Y++){let $=B.added[Y],it=M.indexOf($);if(it===-1){for(let bt=0;bt<E.length;bt++)if(bt>=M.length){M.push($),it=bt;break}else if(M[bt]===null){M[bt]=$,it=bt;break}if(it===-1)break}let st=E[it];st&&st.connect($)}}let P=new V,k=new V;function v(B,Y,$){P.setFromMatrixPosition(Y.matrixWorld),k.setFromMatrixPosition($.matrixWorld);let it=P.distanceTo(k),st=Y.projectionMatrix.elements,bt=$.projectionMatrix.elements,Ft=st[14]/(st[10]-1),oe=st[14]/(st[10]+1),Yt=(st[9]+1)/st[5],se=(st[9]-1)/st[5],W=(st[8]-1)/st[0],Ue=(bt[8]+1)/bt[0],Gt=Ft*W,Wt=Ft*Ue,Lt=it/(-W+Ue),ae=Lt*-W;if(Y.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(ae),B.translateZ(Lt),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),st[10]===-1)B.projectionMatrix.copy(Y.projectionMatrix),B.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{let At=Ft+Lt,I=oe+Lt,b=Gt-ae,J=Wt+(it-ae),rt=Yt*oe/I*At,at=se*oe/I*At;B.projectionMatrix.makePerspective(b,J,rt,at,At,I),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function T(B,Y){Y===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(Y.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let Y=B.near,$=B.far;y.texture!==null&&(y.depthNear>0&&(Y=y.depthNear),y.depthFar>0&&($=y.depthFar)),x.near=N.near=w.near=Y,x.far=N.far=w.far=$,(A!==x.near||F!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),A=x.near,F=x.far),w.layers.mask=B.layers.mask|2,N.layers.mask=B.layers.mask|4,x.layers.mask=w.layers.mask|N.layers.mask;let it=B.parent,st=x.cameras;T(x,it);for(let bt=0;bt<st.length;bt++)T(st[bt],it);st.length===2?v(x,w,N):x.projectionMatrix.copy(w.projectionMatrix),U(B,x,it)};function U(B,Y,$){$===null?B.matrix.copy(Y.matrixWorld):(B.matrix.copy($.matrixWorld),B.matrix.invert(),B.matrix.multiply(Y.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(Y.projectionMatrix),B.projectionMatrixInverse.copy(Y.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Bl*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(B){l=B,d!==null&&(d.fixedFoveation=B),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=B)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(x)};let Z=null;function H(B,Y){if(u=Y.getViewerPose(c||o),_=Y,u!==null){let $=u.views;f!==null&&(t.setRenderTargetFramebuffer(C,f.framebuffer),t.setRenderTarget(C));let it=!1;$.length!==x.cameras.length&&(x.cameras.length=0,it=!0);for(let bt=0;bt<$.length;bt++){let Ft=$[bt],oe=null;if(f!==null)oe=f.getViewport(Ft);else{let se=h.getViewSubImage(d,Ft);oe=se.viewport,bt===0&&(t.setRenderTargetTextures(C,se.colorTexture,d.ignoreDepthValues?void 0:se.depthStencilTexture),t.setRenderTarget(C))}let Yt=g[bt];Yt===void 0&&(Yt=new je,Yt.layers.enable(bt),Yt.viewport=new Ce,g[bt]=Yt),Yt.matrix.fromArray(Ft.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(Ft.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(oe.x,oe.y,oe.width,oe.height),bt===0&&(x.matrix.copy(Yt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),it===!0&&x.cameras.push(Yt)}let st=s.enabledFeatures;if(st&&st.includes("depth-sensing")){let bt=h.getDepthInformation($[0]);bt&&bt.isValid&&bt.texture&&y.init(t,bt,s.renderState)}}for(let $=0;$<E.length;$++){let it=M[$],st=E[$];it!==null&&st!==void 0&&st.update(it,Y,c||o)}Z&&Z(B,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),_=null}let lt=new Uu;lt.setAnimationLoop(H),this.setAnimationLoop=function(B){Z=B},this.dispose=function(){}}},hs=new ei,rx=new ye;function ox(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Du(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,C,E,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,C,E):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===an&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===an&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let C=t.get(p),E=C.envMap,M=C.envMapRotation;E&&(m.envMap.value=E,hs.copy(M),hs.x*=-1,hs.y*=-1,hs.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(hs.y*=-1,hs.z*=-1),m.envMapRotation.value.setFromMatrix4(rx.makeRotationFromEuler(hs)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,C,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*C,m.scale.value=E*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,C){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===an&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=C.texture,m.transmissionSamplerSize.value.set(C.width,C.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let C=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(C.matrixWorld),m.nearDistance.value=C.shadow.camera.near,m.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ax(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(C,E){let M=E.program;n.uniformBlockBinding(C,M)}function c(C,E){let M=s[C.id];M===void 0&&(_(C),M=u(C),s[C.id]=M,C.addEventListener("dispose",m));let z=E.program;n.updateUBOMapping(C,z);let D=t.render.frame;r[C.id]!==D&&(d(C),r[C.id]=D)}function u(C){let E=h();C.__bindingPointIndex=E;let M=i.createBuffer(),z=C.__size,D=C.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,z,D),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,M),M}function h(){for(let C=0;C<a;C++)if(o.indexOf(C)===-1)return o.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(C){let E=s[C.id],M=C.uniforms,z=C.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let D=0,w=M.length;D<w;D++){let N=Array.isArray(M[D])?M[D]:[M[D]];for(let g=0,x=N.length;g<x;g++){let A=N[g];if(f(A,D,g,z)===!0){let F=A.__offset,R=Array.isArray(A.value)?A.value:[A.value],L=0;for(let O=0;O<R.length;O++){let P=R[O],k=y(P);typeof P=="number"||typeof P=="boolean"?(A.__data[0]=P,i.bufferSubData(i.UNIFORM_BUFFER,F+L,A.__data)):P.isMatrix3?(A.__data[0]=P.elements[0],A.__data[1]=P.elements[1],A.__data[2]=P.elements[2],A.__data[3]=0,A.__data[4]=P.elements[3],A.__data[5]=P.elements[4],A.__data[6]=P.elements[5],A.__data[7]=0,A.__data[8]=P.elements[6],A.__data[9]=P.elements[7],A.__data[10]=P.elements[8],A.__data[11]=0):(P.toArray(A.__data,L),L+=k.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(C,E,M,z){let D=C.value,w=E+"_"+M;if(z[w]===void 0)return typeof D=="number"||typeof D=="boolean"?z[w]=D:z[w]=D.clone(),!0;{let N=z[w];if(typeof D=="number"||typeof D=="boolean"){if(N!==D)return z[w]=D,!0}else if(N.equals(D)===!1)return N.copy(D),!0}return!1}function _(C){let E=C.uniforms,M=0,z=16;for(let w=0,N=E.length;w<N;w++){let g=Array.isArray(E[w])?E[w]:[E[w]];for(let x=0,A=g.length;x<A;x++){let F=g[x],R=Array.isArray(F.value)?F.value:[F.value];for(let L=0,O=R.length;L<O;L++){let P=R[L],k=y(P),v=M%z,T=v%k.boundary,U=v+T;M+=T,U!==0&&z-U<k.storage&&(M+=z-U),F.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=M,M+=k.storage}}}let D=M%z;return D>0&&(M+=z-D),C.__size=M,C.__cache={},this}function y(C){let E={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(E.boundary=4,E.storage=4):C.isVector2?(E.boundary=8,E.storage=8):C.isVector3||C.isColor?(E.boundary=16,E.storage=12):C.isVector4?(E.boundary=16,E.storage=16):C.isMatrix3?(E.boundary=48,E.storage=48):C.isMatrix4?(E.boundary=64,E.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),E}function m(C){let E=C.target;E.removeEventListener("dispose",m);let M=o.indexOf(E.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let C in s)i.deleteBuffer(s[C]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Go=class{constructor(t={}){let{canvas:e=ud(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let _=new Uint32Array(4),y=new Int32Array(4),m=null,p=null,C=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=rn,this.toneMapping=Hi,this.toneMappingExposure=1;let M=this,z=!1,D=0,w=0,N=null,g=-1,x=null,A=new Ce,F=new Ce,R=null,L=new jt(0),O=0,P=e.width,k=e.height,v=1,T=null,U=null,Z=new Ce(0,0,P,k),H=new Ce(0,0,P,k),lt=!1,B=new Ur,Y=!1,$=!1,it=new ye,st=new ye,bt=new V,Ft=new Ce,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Yt=!1;function se(){return N===null?v:1}let W=n;function Ue(S,X){return e.getContext(S,X)}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Mc}`),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),W===null){let X="webgl2";if(W=Ue(X,S),W===null)throw Ue(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Gt,Wt,Lt,ae,At,I,b,J,rt,at,nt,Tt,ft,yt,ee,ct,_t,Ot,Ct,pt,Ht,Zt,me,G;function mt(){Gt=new S0(W),Gt.init(),Zt=new ex(W,Gt),Wt=new x0(W,Gt,t,Zt),Lt=new jg(W,Gt),Wt.reverseDepthBuffer&&d&&Lt.buffers.depth.setReversed(!0),ae=new E0(W),At=new zg,I=new tx(W,Gt,Lt,At,Wt,Zt,ae),b=new v0(M),J=new b0(M),rt=new Dd(W),me=new m0(W,rt),at=new w0(W,rt,ae,me),nt=new C0(W,at,rt,ae),Ct=new A0(W,Wt,I),ct=new _0(At),Tt=new Bg(M,b,J,Gt,Wt,me,ct),ft=new ox(M,At),yt=new Vg,ee=new Yg(Gt),Ot=new p0(M,b,J,Lt,nt,f,l),_t=new $g(M,nt,Wt),G=new ax(W,ae,Wt,Lt),pt=new g0(W,Gt,ae),Ht=new T0(W,Gt,ae),ae.programs=Tt.programs,M.capabilities=Wt,M.extensions=Gt,M.properties=At,M.renderLists=yt,M.shadowMap=_t,M.state=Lt,M.info=ae}mt();let et=new tc(M,W);this.xr=et,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let S=Gt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Gt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return v},this.setPixelRatio=function(S){S!==void 0&&(v=S,this.setSize(P,k,!1))},this.getSize=function(S){return S.set(P,k)},this.setSize=function(S,X,K=!0){if(et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=S,k=X,e.width=Math.floor(S*v),e.height=Math.floor(X*v),K===!0&&(e.style.width=S+"px",e.style.height=X+"px"),this.setViewport(0,0,S,X)},this.getDrawingBufferSize=function(S){return S.set(P*v,k*v).floor()},this.setDrawingBufferSize=function(S,X,K){P=S,k=X,v=K,e.width=Math.floor(S*K),e.height=Math.floor(X*K),this.setViewport(0,0,S,X)},this.getCurrentViewport=function(S){return S.copy(A)},this.getViewport=function(S){return S.copy(Z)},this.setViewport=function(S,X,K,j){S.isVector4?Z.set(S.x,S.y,S.z,S.w):Z.set(S,X,K,j),Lt.viewport(A.copy(Z).multiplyScalar(v).round())},this.getScissor=function(S){return S.copy(H)},this.setScissor=function(S,X,K,j){S.isVector4?H.set(S.x,S.y,S.z,S.w):H.set(S,X,K,j),Lt.scissor(F.copy(H).multiplyScalar(v).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(S){Lt.setScissorTest(lt=S)},this.setOpaqueSort=function(S){T=S},this.setTransparentSort=function(S){U=S},this.getClearColor=function(S){return S.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor.apply(Ot,arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha.apply(Ot,arguments)},this.clear=function(S=!0,X=!0,K=!0){let j=0;if(S){let q=!1;if(N!==null){let ht=N.texture.format;q=ht===Cc||ht===Ac||ht===Ec}if(q){let ht=N.texture.type,xt=ht===Mi||ht===xs||ht===Pr||ht===er||ht===wc||ht===Tc,Rt=Ot.getClearColor(),It=Ot.getClearAlpha(),zt=Rt.r,qt=Rt.g,Pt=Rt.b;xt?(_[0]=zt,_[1]=qt,_[2]=Pt,_[3]=It,W.clearBufferuiv(W.COLOR,0,_)):(y[0]=zt,y[1]=qt,y[2]=Pt,y[3]=It,W.clearBufferiv(W.COLOR,0,y))}else j|=W.COLOR_BUFFER_BIT}X&&(j|=W.DEPTH_BUFFER_BIT),K&&(j|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),yt.dispose(),ee.dispose(),At.dispose(),b.dispose(),J.dispose(),nt.dispose(),me.dispose(),G.dispose(),Tt.dispose(),et.dispose(),et.removeEventListener("sessionstart",rh),et.removeEventListener("sessionend",oh),ss.stop()};function ot(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),z=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),z=!1;let S=ae.autoReset,X=_t.enabled,K=_t.autoUpdate,j=_t.needsUpdate,q=_t.type;mt(),ae.autoReset=S,_t.enabled=X,_t.autoUpdate=K,_t.needsUpdate=j,_t.type=q}function gt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Xt(S){let X=S.target;X.removeEventListener("dispose",Xt),Ae(X)}function Ae(S){qe(S),At.remove(S)}function qe(S){let X=At.get(S).programs;X!==void 0&&(X.forEach(function(K){Tt.releaseProgram(K)}),S.isShaderMaterial&&Tt.releaseShaderCache(S))}this.renderBufferDirect=function(S,X,K,j,q,ht){X===null&&(X=oe);let xt=q.isMesh&&q.matrixWorld.determinant()<0,Rt=yf(S,X,K,j,q);Lt.setMaterial(j,xt);let It=K.index,zt=1;if(j.wireframe===!0){if(It=at.getWireframeAttribute(K),It===void 0)return;zt=2}let qt=K.drawRange,Pt=K.attributes.position,le=qt.start*zt,ge=(qt.start+qt.count)*zt;ht!==null&&(le=Math.max(le,ht.start*zt),ge=Math.min(ge,(ht.start+ht.count)*zt)),It!==null?(le=Math.max(le,0),ge=Math.min(ge,It.count)):Pt!=null&&(le=Math.max(le,0),ge=Math.min(ge,Pt.count));let _e=ge-le;if(_e<0||_e===1/0)return;me.setup(q,j,Rt,K,It);let nn,ce=pt;if(It!==null&&(nn=rt.get(It),ce=Ht,ce.setIndex(nn)),q.isMesh)j.wireframe===!0?(Lt.setLineWidth(j.wireframeLinewidth*se()),ce.setMode(W.LINES)):ce.setMode(W.TRIANGLES);else if(q.isLine){let Ut=j.linewidth;Ut===void 0&&(Ut=1),Lt.setLineWidth(Ut*se()),q.isLineSegments?ce.setMode(W.LINES):q.isLineLoop?ce.setMode(W.LINE_LOOP):ce.setMode(W.LINE_STRIP)}else q.isPoints?ce.setMode(W.POINTS):q.isSprite&&ce.setMode(W.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)ce.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(Gt.get("WEBGL_multi_draw"))ce.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Ut=q._multiDrawStarts,ui=q._multiDrawCounts,he=q._multiDrawCount,Nn=It?rt.get(It).bytesPerElement:1,Ls=At.get(j).currentProgram.getUniforms();for(let dn=0;dn<he;dn++)Ls.setValue(W,"_gl_DrawID",dn),ce.render(Ut[dn]/Nn,ui[dn])}else if(q.isInstancedMesh)ce.renderInstances(le,_e,q.count);else if(K.isInstancedBufferGeometry){let Ut=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,ui=Math.min(K.instanceCount,Ut);ce.renderInstances(le,_e,ui)}else ce.render(le,_e)};function ue(S,X,K){S.transparent===!0&&S.side===kn&&S.forceSinglePass===!1?(S.side=an,S.needsUpdate=!0,Qr(S,X,K),S.side=Gi,S.needsUpdate=!0,Qr(S,X,K),S.side=kn):Qr(S,X,K)}this.compile=function(S,X,K=null){K===null&&(K=S),p=ee.get(K),p.init(X),E.push(p),K.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),S!==K&&S.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights();let j=new Set;return S.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let ht=q.material;if(ht)if(Array.isArray(ht))for(let xt=0;xt<ht.length;xt++){let Rt=ht[xt];ue(Rt,K,q),j.add(Rt)}else ue(ht,K,q),j.add(ht)}),E.pop(),p=null,j},this.compileAsync=function(S,X,K=null){let j=this.compile(S,X,K);return new Promise(q=>{function ht(){if(j.forEach(function(xt){At.get(xt).currentProgram.isReady()&&j.delete(xt)}),j.size===0){q(S);return}setTimeout(ht,10)}Gt.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let Un=null;function hi(S){Un&&Un(S)}function rh(){ss.stop()}function oh(){ss.start()}let ss=new Uu;ss.setAnimationLoop(hi),typeof self<"u"&&ss.setContext(self),this.setAnimationLoop=function(S){Un=S,et.setAnimationLoop(S),S===null?ss.stop():ss.start()},et.addEventListener("sessionstart",rh),et.addEventListener("sessionend",oh),this.render=function(S,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera(X),X=et.getCamera()),S.isScene===!0&&S.onBeforeRender(M,S,X,N),p=ee.get(S,E.length),p.init(X),E.push(p),st.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),B.setFromProjectionMatrix(st),$=this.localClippingEnabled,Y=ct.init(this.clippingPlanes,$),m=yt.get(S,C.length),m.init(),C.push(m),et.enabled===!0&&et.isPresenting===!0){let ht=M.xr.getDepthSensingMesh();ht!==null&&xa(ht,X,-1/0,M.sortObjects)}xa(S,X,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(T,U),Yt=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,Yt&&Ot.addToRenderList(m,S),this.info.render.frame++,Y===!0&&ct.beginShadows();let K=p.state.shadowsArray;_t.render(K,S,X),Y===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=m.opaque,q=m.transmissive;if(p.setupLights(),X.isArrayCamera){let ht=X.cameras;if(q.length>0)for(let xt=0,Rt=ht.length;xt<Rt;xt++){let It=ht[xt];lh(j,q,S,It)}Yt&&Ot.render(S);for(let xt=0,Rt=ht.length;xt<Rt;xt++){let It=ht[xt];ah(m,S,It,It.viewport)}}else q.length>0&&lh(j,q,S,X),Yt&&Ot.render(S),ah(m,S,X);N!==null&&(I.updateMultisampleRenderTarget(N),I.updateRenderTargetMipmap(N)),S.isScene===!0&&S.onAfterRender(M,S,X),me.resetDefaultState(),g=-1,x=null,E.pop(),E.length>0?(p=E[E.length-1],Y===!0&&ct.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,C.pop(),C.length>0?m=C[C.length-1]:m=null};function xa(S,X,K,j){if(S.visible===!1)return;if(S.layers.test(X.layers)){if(S.isGroup)K=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(X);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||B.intersectsSprite(S)){j&&Ft.setFromMatrixPosition(S.matrixWorld).applyMatrix4(st);let xt=nt.update(S),Rt=S.material;Rt.visible&&m.push(S,xt,Rt,K,Ft.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||B.intersectsObject(S))){let xt=nt.update(S),Rt=S.material;if(j&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ft.copy(S.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Ft.copy(xt.boundingSphere.center)),Ft.applyMatrix4(S.matrixWorld).applyMatrix4(st)),Array.isArray(Rt)){let It=xt.groups;for(let zt=0,qt=It.length;zt<qt;zt++){let Pt=It[zt],le=Rt[Pt.materialIndex];le&&le.visible&&m.push(S,xt,le,K,Ft.z,Pt)}}else Rt.visible&&m.push(S,xt,Rt,K,Ft.z,null)}}let ht=S.children;for(let xt=0,Rt=ht.length;xt<Rt;xt++)xa(ht[xt],X,K,j)}function ah(S,X,K,j){let q=S.opaque,ht=S.transmissive,xt=S.transparent;p.setupLightsView(K),Y===!0&&ct.setGlobalState(M.clippingPlanes,K),j&&Lt.viewport(A.copy(j)),q.length>0&&jr(q,X,K),ht.length>0&&jr(ht,X,K),xt.length>0&&jr(xt,X,K),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function lh(S,X,K,j){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new bi(1,1,{generateMipmaps:!0,type:Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float")?Fr:Mi,minFilter:gs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:re.workingColorSpace}));let ht=p.state.transmissionRenderTarget[j.id],xt=j.viewport||A;ht.setSize(xt.z,xt.w);let Rt=M.getRenderTarget();M.setRenderTarget(ht),M.getClearColor(L),O=M.getClearAlpha(),O<1&&M.setClearColor(16777215,.5),M.clear(),Yt&&Ot.render(K);let It=M.toneMapping;M.toneMapping=Hi;let zt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),Y===!0&&ct.setGlobalState(M.clippingPlanes,j),jr(S,K,j),I.updateMultisampleRenderTarget(ht),I.updateRenderTargetMipmap(ht),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let Pt=0,le=X.length;Pt<le;Pt++){let ge=X[Pt],_e=ge.object,nn=ge.geometry,ce=ge.material,Ut=ge.group;if(ce.side===kn&&_e.layers.test(j.layers)){let ui=ce.side;ce.side=an,ce.needsUpdate=!0,ch(_e,K,j,nn,ce,Ut),ce.side=ui,ce.needsUpdate=!0,qt=!0}}qt===!0&&(I.updateMultisampleRenderTarget(ht),I.updateRenderTargetMipmap(ht))}M.setRenderTarget(Rt),M.setClearColor(L,O),zt!==void 0&&(j.viewport=zt),M.toneMapping=It}function jr(S,X,K){let j=X.isScene===!0?X.overrideMaterial:null;for(let q=0,ht=S.length;q<ht;q++){let xt=S[q],Rt=xt.object,It=xt.geometry,zt=j===null?xt.material:j,qt=xt.group;Rt.layers.test(K.layers)&&ch(Rt,X,K,It,zt,qt)}}function ch(S,X,K,j,q,ht){S.onBeforeRender(M,X,K,j,q,ht),S.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),q.onBeforeRender(M,X,K,j,S,ht),q.transparent===!0&&q.side===kn&&q.forceSinglePass===!1?(q.side=an,q.needsUpdate=!0,M.renderBufferDirect(K,X,j,q,S,ht),q.side=Gi,q.needsUpdate=!0,M.renderBufferDirect(K,X,j,q,S,ht),q.side=kn):M.renderBufferDirect(K,X,j,q,S,ht),S.onAfterRender(M,X,K,j,q,ht)}function Qr(S,X,K){X.isScene!==!0&&(X=oe);let j=At.get(S),q=p.state.lights,ht=p.state.shadowsArray,xt=q.state.version,Rt=Tt.getParameters(S,q.state,ht,X,K),It=Tt.getProgramCacheKey(Rt),zt=j.programs;j.environment=S.isMeshStandardMaterial?X.environment:null,j.fog=X.fog,j.envMap=(S.isMeshStandardMaterial?J:b).get(S.envMap||j.environment),j.envMapRotation=j.environment!==null&&S.envMap===null?X.environmentRotation:S.envMapRotation,zt===void 0&&(S.addEventListener("dispose",Xt),zt=new Map,j.programs=zt);let qt=zt.get(It);if(qt!==void 0){if(j.currentProgram===qt&&j.lightsStateVersion===xt)return uh(S,Rt),qt}else Rt.uniforms=Tt.getUniforms(S),S.onBeforeCompile(Rt,M),qt=Tt.acquireProgram(Rt,It),zt.set(It,qt),j.uniforms=Rt.uniforms;let Pt=j.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Pt.clippingPlanes=ct.uniform),uh(S,Rt),j.needsLights=bf(S),j.lightsStateVersion=xt,j.needsLights&&(Pt.ambientLightColor.value=q.state.ambient,Pt.lightProbe.value=q.state.probe,Pt.directionalLights.value=q.state.directional,Pt.directionalLightShadows.value=q.state.directionalShadow,Pt.spotLights.value=q.state.spot,Pt.spotLightShadows.value=q.state.spotShadow,Pt.rectAreaLights.value=q.state.rectArea,Pt.ltc_1.value=q.state.rectAreaLTC1,Pt.ltc_2.value=q.state.rectAreaLTC2,Pt.pointLights.value=q.state.point,Pt.pointLightShadows.value=q.state.pointShadow,Pt.hemisphereLights.value=q.state.hemi,Pt.directionalShadowMap.value=q.state.directionalShadowMap,Pt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Pt.spotShadowMap.value=q.state.spotShadowMap,Pt.spotLightMatrix.value=q.state.spotLightMatrix,Pt.spotLightMap.value=q.state.spotLightMap,Pt.pointShadowMap.value=q.state.pointShadowMap,Pt.pointShadowMatrix.value=q.state.pointShadowMatrix),j.currentProgram=qt,j.uniformsList=null,qt}function hh(S){if(S.uniformsList===null){let X=S.currentProgram.getUniforms();S.uniformsList=Ks.seqWithValue(X.seq,S.uniforms)}return S.uniformsList}function uh(S,X){let K=At.get(S);K.outputColorSpace=X.outputColorSpace,K.batching=X.batching,K.batchingColor=X.batchingColor,K.instancing=X.instancing,K.instancingColor=X.instancingColor,K.instancingMorph=X.instancingMorph,K.skinning=X.skinning,K.morphTargets=X.morphTargets,K.morphNormals=X.morphNormals,K.morphColors=X.morphColors,K.morphTargetsCount=X.morphTargetsCount,K.numClippingPlanes=X.numClippingPlanes,K.numIntersection=X.numClipIntersection,K.vertexAlphas=X.vertexAlphas,K.vertexTangents=X.vertexTangents,K.toneMapping=X.toneMapping}function yf(S,X,K,j,q){X.isScene!==!0&&(X=oe),I.resetTextureUnits();let ht=X.fog,xt=j.isMeshStandardMaterial?X.environment:null,Rt=N===null?M.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:ar,It=(j.isMeshStandardMaterial?J:b).get(j.envMap||xt),zt=j.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,qt=!!K.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Pt=!!K.morphAttributes.position,le=!!K.morphAttributes.normal,ge=!!K.morphAttributes.color,_e=Hi;j.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(_e=M.toneMapping);let nn=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ce=nn!==void 0?nn.length:0,Ut=At.get(j),ui=p.state.lights;if(Y===!0&&($===!0||S!==x)){let En=S===x&&j.id===g;ct.setState(j,S,En)}let he=!1;j.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==ui.state.version||Ut.outputColorSpace!==Rt||q.isBatchedMesh&&Ut.batching===!1||!q.isBatchedMesh&&Ut.batching===!0||q.isBatchedMesh&&Ut.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Ut.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Ut.instancing===!1||!q.isInstancedMesh&&Ut.instancing===!0||q.isSkinnedMesh&&Ut.skinning===!1||!q.isSkinnedMesh&&Ut.skinning===!0||q.isInstancedMesh&&Ut.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ut.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ut.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ut.instancingMorph===!1&&q.morphTexture!==null||Ut.envMap!==It||j.fog===!0&&Ut.fog!==ht||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==ct.numPlanes||Ut.numIntersection!==ct.numIntersection)||Ut.vertexAlphas!==zt||Ut.vertexTangents!==qt||Ut.morphTargets!==Pt||Ut.morphNormals!==le||Ut.morphColors!==ge||Ut.toneMapping!==_e||Ut.morphTargetsCount!==ce)&&(he=!0):(he=!0,Ut.__version=j.version);let Nn=Ut.currentProgram;he===!0&&(Nn=Qr(j,X,q));let Ls=!1,dn=!1,vr=!1,ve=Nn.getUniforms(),jn=Ut.uniforms;if(Lt.useProgram(Nn.program)&&(Ls=!0,dn=!0,vr=!0),j.id!==g&&(g=j.id,dn=!0),Ls||x!==S){Lt.buffers.depth.getReversed()?(it.copy(S.projectionMatrix),dd(it),pd(it),ve.setValue(W,"projectionMatrix",it)):ve.setValue(W,"projectionMatrix",S.projectionMatrix),ve.setValue(W,"viewMatrix",S.matrixWorldInverse);let Li=ve.map.cameraPosition;Li!==void 0&&Li.setValue(W,bt.setFromMatrixPosition(S.matrixWorld)),Wt.logarithmicDepthBuffer&&ve.setValue(W,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&ve.setValue(W,"isOrthographic",S.isOrthographicCamera===!0),x!==S&&(x=S,dn=!0,vr=!0)}if(q.isSkinnedMesh){ve.setOptional(W,q,"bindMatrix"),ve.setOptional(W,q,"bindMatrixInverse");let En=q.skeleton;En&&(En.boneTexture===null&&En.computeBoneTexture(),ve.setValue(W,"boneTexture",En.boneTexture,I))}q.isBatchedMesh&&(ve.setOptional(W,q,"batchingTexture"),ve.setValue(W,"batchingTexture",q._matricesTexture,I),ve.setOptional(W,q,"batchingIdTexture"),ve.setValue(W,"batchingIdTexture",q._indirectTexture,I),ve.setOptional(W,q,"batchingColorTexture"),q._colorsTexture!==null&&ve.setValue(W,"batchingColorTexture",q._colorsTexture,I));let yr=K.morphAttributes;if((yr.position!==void 0||yr.normal!==void 0||yr.color!==void 0)&&Ct.update(q,K,Nn),(dn||Ut.receiveShadow!==q.receiveShadow)&&(Ut.receiveShadow=q.receiveShadow,ve.setValue(W,"receiveShadow",q.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(jn.envMap.value=It,jn.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&X.environment!==null&&(jn.envMapIntensity.value=X.environmentIntensity),dn&&(ve.setValue(W,"toneMappingExposure",M.toneMappingExposure),Ut.needsLights&&Mf(jn,vr),ht&&j.fog===!0&&ft.refreshFogUniforms(jn,ht),ft.refreshMaterialUniforms(jn,j,v,k,p.state.transmissionRenderTarget[S.id]),Ks.upload(W,hh(Ut),jn,I)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Ks.upload(W,hh(Ut),jn,I),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&ve.setValue(W,"center",q.center),ve.setValue(W,"modelViewMatrix",q.modelViewMatrix),ve.setValue(W,"normalMatrix",q.normalMatrix),ve.setValue(W,"modelMatrix",q.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let En=j.uniformsGroups;for(let Li=0,Di=En.length;Li<Di;Li++){let fh=En[Li];G.update(fh,Nn),G.bind(fh,Nn)}}return Nn}function Mf(S,X){S.ambientLightColor.needsUpdate=X,S.lightProbe.needsUpdate=X,S.directionalLights.needsUpdate=X,S.directionalLightShadows.needsUpdate=X,S.pointLights.needsUpdate=X,S.pointLightShadows.needsUpdate=X,S.spotLights.needsUpdate=X,S.spotLightShadows.needsUpdate=X,S.rectAreaLights.needsUpdate=X,S.hemisphereLights.needsUpdate=X}function bf(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(S,X,K){At.get(S.texture).__webglTexture=X,At.get(S.depthTexture).__webglTexture=K;let j=At.get(S);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=K===void 0,j.__autoAllocateDepthBuffer||Gt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,X){let K=At.get(S);K.__webglFramebuffer=X,K.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(S,X=0,K=0){N=S,D=X,w=K;let j=!0,q=null,ht=!1,xt=!1;if(S){let It=At.get(S);if(It.__useDefaultFramebuffer!==void 0)Lt.bindFramebuffer(W.FRAMEBUFFER,null),j=!1;else if(It.__webglFramebuffer===void 0)I.setupRenderTarget(S);else if(It.__hasExternalTextures)I.rebindTextures(S,At.get(S.texture).__webglTexture,At.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Pt=S.depthTexture;if(It.__boundDepthTexture!==Pt){if(Pt!==null&&At.has(Pt)&&(S.width!==Pt.image.width||S.height!==Pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(S)}}let zt=S.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(xt=!0);let qt=At.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(qt[X])?q=qt[X][K]:q=qt[X],ht=!0):S.samples>0&&I.useMultisampledRTT(S)===!1?q=At.get(S).__webglMultisampledFramebuffer:Array.isArray(qt)?q=qt[K]:q=qt,A.copy(S.viewport),F.copy(S.scissor),R=S.scissorTest}else A.copy(Z).multiplyScalar(v).floor(),F.copy(H).multiplyScalar(v).floor(),R=lt;if(Lt.bindFramebuffer(W.FRAMEBUFFER,q)&&j&&Lt.drawBuffers(S,q),Lt.viewport(A),Lt.scissor(F),Lt.setScissorTest(R),ht){let It=At.get(S.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+X,It.__webglTexture,K)}else if(xt){let It=At.get(S.texture),zt=X||0;W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,It.__webglTexture,K||0,zt)}g=-1},this.readRenderTargetPixels=function(S,X,K,j,q,ht,xt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=At.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xt!==void 0&&(Rt=Rt[xt]),Rt){Lt.bindFramebuffer(W.FRAMEBUFFER,Rt);try{let It=S.texture,zt=It.format,qt=It.type;if(!Wt.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Wt.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=S.width-j&&K>=0&&K<=S.height-q&&W.readPixels(X,K,j,q,Zt.convert(zt),Zt.convert(qt),ht)}finally{let It=N!==null?At.get(N).__webglFramebuffer:null;Lt.bindFramebuffer(W.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(S,X,K,j,q,ht,xt){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=At.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xt!==void 0&&(Rt=Rt[xt]),Rt){let It=S.texture,zt=It.format,qt=It.type;if(!Wt.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Wt.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=S.width-j&&K>=0&&K<=S.height-q){Lt.bindFramebuffer(W.FRAMEBUFFER,Rt);let Pt=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Pt),W.bufferData(W.PIXEL_PACK_BUFFER,ht.byteLength,W.STREAM_READ),W.readPixels(X,K,j,q,Zt.convert(zt),Zt.convert(qt),0);let le=N!==null?At.get(N).__webglFramebuffer:null;Lt.bindFramebuffer(W.FRAMEBUFFER,le);let ge=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await fd(W,ge,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Pt),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,ht),W.deleteBuffer(Pt),W.deleteSync(ge),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,X=null,K=0){S.isTexture!==!0&&(Er("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,S=arguments[1]);let j=Math.pow(2,-K),q=Math.floor(S.image.width*j),ht=Math.floor(S.image.height*j),xt=X!==null?X.x:0,Rt=X!==null?X.y:0;I.setTexture2D(S,0),W.copyTexSubImage2D(W.TEXTURE_2D,K,0,0,xt,Rt,q,ht),Lt.unbindTexture()},this.copyTextureToTexture=function(S,X,K=null,j=null,q=0){S.isTexture!==!0&&(Er("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,S=arguments[1],X=arguments[2],q=arguments[3]||0,K=null);let ht,xt,Rt,It,zt,qt,Pt,le,ge,_e=S.isCompressedTexture?S.mipmaps[q]:S.image;K!==null?(ht=K.max.x-K.min.x,xt=K.max.y-K.min.y,Rt=K.isBox3?K.max.z-K.min.z:1,It=K.min.x,zt=K.min.y,qt=K.isBox3?K.min.z:0):(ht=_e.width,xt=_e.height,Rt=_e.depth||1,It=0,zt=0,qt=0),j!==null?(Pt=j.x,le=j.y,ge=j.z):(Pt=0,le=0,ge=0);let nn=Zt.convert(X.format),ce=Zt.convert(X.type),Ut;X.isData3DTexture?(I.setTexture3D(X,0),Ut=W.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(I.setTexture2DArray(X,0),Ut=W.TEXTURE_2D_ARRAY):(I.setTexture2D(X,0),Ut=W.TEXTURE_2D),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,X.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,X.unpackAlignment);let ui=W.getParameter(W.UNPACK_ROW_LENGTH),he=W.getParameter(W.UNPACK_IMAGE_HEIGHT),Nn=W.getParameter(W.UNPACK_SKIP_PIXELS),Ls=W.getParameter(W.UNPACK_SKIP_ROWS),dn=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,_e.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,_e.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,It),W.pixelStorei(W.UNPACK_SKIP_ROWS,zt),W.pixelStorei(W.UNPACK_SKIP_IMAGES,qt);let vr=S.isDataArrayTexture||S.isData3DTexture,ve=X.isDataArrayTexture||X.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let jn=At.get(S),yr=At.get(X),En=At.get(jn.__renderTarget),Li=At.get(yr.__renderTarget);Lt.bindFramebuffer(W.READ_FRAMEBUFFER,En.__webglFramebuffer),Lt.bindFramebuffer(W.DRAW_FRAMEBUFFER,Li.__webglFramebuffer);for(let Di=0;Di<Rt;Di++)vr&&W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,At.get(S).__webglTexture,q,qt+Di),S.isDepthTexture?(ve&&W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,At.get(X).__webglTexture,q,ge+Di),W.blitFramebuffer(It,zt,ht,xt,Pt,le,ht,xt,W.DEPTH_BUFFER_BIT,W.NEAREST)):ve?W.copyTexSubImage3D(Ut,q,Pt,le,ge+Di,It,zt,ht,xt):W.copyTexSubImage2D(Ut,q,Pt,le,ge+Di,It,zt,ht,xt);Lt.bindFramebuffer(W.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else ve?S.isDataTexture||S.isData3DTexture?W.texSubImage3D(Ut,q,Pt,le,ge,ht,xt,Rt,nn,ce,_e.data):X.isCompressedArrayTexture?W.compressedTexSubImage3D(Ut,q,Pt,le,ge,ht,xt,Rt,nn,_e.data):W.texSubImage3D(Ut,q,Pt,le,ge,ht,xt,Rt,nn,ce,_e):S.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,q,Pt,le,ht,xt,nn,ce,_e.data):S.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,q,Pt,le,_e.width,_e.height,nn,_e.data):W.texSubImage2D(W.TEXTURE_2D,q,Pt,le,ht,xt,nn,ce,_e);W.pixelStorei(W.UNPACK_ROW_LENGTH,ui),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,he),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Nn),W.pixelStorei(W.UNPACK_SKIP_ROWS,Ls),W.pixelStorei(W.UNPACK_SKIP_IMAGES,dn),q===0&&X.generateMipmaps&&W.generateMipmap(Ut),Lt.unbindTexture()},this.copyTextureToTexture3D=function(S,X,K=null,j=null,q=0){return S.isTexture!==!0&&(Er("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,j=arguments[1]||null,S=arguments[2],X=arguments[3],q=arguments[4]||0),Er('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,X,K,j,q)},this.initRenderTarget=function(S){At.get(S).__webglFramebuffer===void 0&&I.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?I.setTextureCube(S,0):S.isData3DTexture?I.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?I.setTexture2DArray(S,0):I.setTexture2D(S,0),Lt.unbindTexture()},this.resetState=function(){D=0,w=0,N=null,Lt.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}};var Wo=class extends Qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Xo=class extends xn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Dt:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new V,s=[],r=[],o=[],a=new V,l=new ye;for(let f=0;f<=t;f++){let _=f/t;s[f]=this.getTangentAt(_,new V)}r[0]=new V,o[0]=new V;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(ke(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,_))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ke(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],f*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},qo=class extends Gn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Dt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ec=class extends qo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ic(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var bo=new V,Za=new Ic,Ja=new Ic,$a=new Ic,ii=class extends Gn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new V){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(bo.subVectors(s[0],s[1]).add(s[0]),c=bo);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(bo.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=bo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(h),f),y=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);y<1e-4&&(y=1),_<1e-4&&(_=y),m<1e-4&&(m=y),Za.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,_,y,m),Ja.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,_,y,m),$a.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,_,y,m)}else this.curveType==="catmullrom"&&(Za.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Ja.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),$a.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(Za.calc(l),Ja.calc(l),$a.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function fu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function lx(i,t){let e=1-i;return e*e*t}function cx(i,t){return 2*(1-i)*i*t}function hx(i,t){return i*i*t}function Rr(i,t,e,n){return lx(i,t)+cx(i,e)+hx(i,n)}function ux(i,t){let e=1-i;return e*e*e*t}function fx(i,t){let e=1-i;return 3*e*e*i*t}function dx(i,t){return 3*(1-i)*i*i*t}function px(i,t){return i*i*i*t}function Ir(i,t,e,n,s){return ux(i,t)+fx(i,e)+dx(i,n)+px(i,s)}var nc=class extends Gn{constructor(t=new Dt,e=new Dt,n=new Dt,s=new Dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Dt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ir(t,s.x,r.x,o.x,a.x),Ir(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ic=class extends Gn{constructor(t=new V,e=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ir(t,s.x,r.x,o.x,a.x),Ir(t,s.y,r.y,o.y,a.y),Ir(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},sc=class extends Gn{constructor(t=new Dt,e=new Dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rc=class extends Gn{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oc=class extends Gn{constructor(t=new Dt,e=new Dt,n=new Dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Dt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Rr(t,s.x,r.x,o.x),Rr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yo=class extends Gn{constructor(t=new V,e=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Rr(t,s.x,r.x,o.x),Rr(t,s.y,r.y,o.y),Rr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ac=class extends Gn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Dt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(fu(a,l.x,c.x,u.x,h.x),fu(a,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Dt().fromArray(s))}return this}},mx=Object.freeze({__proto__:null,ArcCurve:ec,CatmullRomCurve3:ii,CubicBezierCurve:nc,CubicBezierCurve3:ic,EllipseCurve:qo,LineCurve:sc,LineCurve3:rc,QuadraticBezierCurve:oc,QuadraticBezierCurve3:Yo,SplineCurve:ac});var Zo=class i extends ln{constructor(t=[new Dt(0,-.5),new Dt(.5,0),new Dt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ke(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/e,h=new V,d=new Dt,f=new V,_=new V,y=new V,m=0,p=0;for(let C=0;C<=t.length-1;C++)switch(C){case 0:m=t[C+1].x-t[C].x,p=t[C+1].y-t[C].y,f.x=p*1,f.y=-m,f.z=p*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(y.x,y.y,y.z);break;default:m=t[C+1].x-t[C].x,p=t[C+1].y-t[C].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(_)}for(let C=0;C<=e;C++){let E=n+C*u*s,M=Math.sin(E),z=Math.cos(E);for(let D=0;D<=t.length-1;D++){h.x=t[D].x*M,h.y=t[D].y,h.z=t[D].x*z,o.push(h.x,h.y,h.z),d.x=C/e,d.y=D/(t.length-1),a.push(d.x,d.y);let w=l[3*D+0]*M,N=l[3*D+1],g=l[3*D+0]*z;c.push(w,N,g)}}for(let C=0;C<e;C++)for(let E=0;E<t.length-1;E++){let M=E+C*t.length,z=M,D=M+t.length,w=M+t.length+1,N=M+1;r.push(z,D,N),r.push(w,N,D)}this.setIndex(r),this.setAttribute("position",new xe(o,3)),this.setAttribute("uv",new xe(a,2)),this.setAttribute("normal",new xe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var _n=class i extends ln{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],_=0,y=[],m=n/2,p=0;C(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new xe(h,3)),this.setAttribute("normal",new xe(d,3)),this.setAttribute("uv",new xe(f,2));function C(){let M=new V,z=new V,D=0,w=(e-t)/n;for(let N=0;N<=r;N++){let g=[],x=N/r,A=x*(e-t)+t;for(let F=0;F<=s;F++){let R=F/s,L=R*l+a,O=Math.sin(L),P=Math.cos(L);z.x=A*O,z.y=-x*n+m,z.z=A*P,h.push(z.x,z.y,z.z),M.set(O,w,P).normalize(),d.push(M.x,M.y,M.z),f.push(R,1-x),g.push(_++)}y.push(g)}for(let N=0;N<s;N++)for(let g=0;g<r;g++){let x=y[g][N],A=y[g+1][N],F=y[g+1][N+1],R=y[g][N+1];(t>0||g!==0)&&(u.push(x,A,R),D+=3),(e>0||g!==r-1)&&(u.push(A,F,R),D+=3)}c.addGroup(p,D,0),p+=D}function E(M){let z=_,D=new Dt,w=new V,N=0,g=M===!0?t:e,x=M===!0?1:-1;for(let F=1;F<=s;F++)h.push(0,m*x,0),d.push(0,x,0),f.push(.5,.5),_++;let A=_;for(let F=0;F<=s;F++){let L=F/s*l+a,O=Math.cos(L),P=Math.sin(L);w.x=g*P,w.y=m*x,w.z=g*O,h.push(w.x,w.y,w.z),d.push(0,x,0),D.x=O*.5+.5,D.y=P*.5*x+.5,f.push(D.x,D.y),_++}for(let F=0;F<s;F++){let R=z+F,L=A+F;M===!0?u.push(L,L+1,R):u.push(L+1,L,R),N+=3}c.addGroup(p,N,M===!0?1:2),p+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var rr=class i extends ln{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new V,d=new V,f=[],_=[],y=[],m=[];for(let p=0;p<=n;p++){let C=[],E=p/n,M=0;p===0&&o===0?M=.5/e:p===n&&l===Math.PI&&(M=-.5/e);for(let z=0;z<=e;z++){let D=z/e;h.x=-t*Math.cos(s+D*r)*Math.sin(o+E*a),h.y=t*Math.cos(o+E*a),h.z=t*Math.sin(s+D*r)*Math.sin(o+E*a),_.push(h.x,h.y,h.z),d.copy(h).normalize(),y.push(d.x,d.y,d.z),m.push(D+M,1-E),C.push(c++)}u.push(C)}for(let p=0;p<n;p++)for(let C=0;C<e;C++){let E=u[p][C+1],M=u[p][C],z=u[p+1][C],D=u[p+1][C+1];(p!==0||o>0)&&f.push(E,M,D),(p!==n-1||l<Math.PI)&&f.push(M,z,D)}this.setIndex(f),this.setAttribute("position",new xe(_,3)),this.setAttribute("normal",new xe(y,3)),this.setAttribute("uv",new xe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Jo=class i extends ln{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new V,h=new V,d=new V;for(let f=0;f<=n;f++)for(let _=0;_<=s;_++){let y=_/s*r,m=f/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(y),h.y=(t+e*Math.cos(m))*Math.sin(y),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(_/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let _=1;_<=s;_++){let y=(s+1)*f+_-1,m=(s+1)*(f-1)+_-1,p=(s+1)*(f-1)+_,C=(s+1)*f+_;o.push(y,m,C),o.push(m,p,C)}this.setIndex(o),this.setAttribute("position",new xe(a,3)),this.setAttribute("normal",new xe(l,3)),this.setAttribute("uv",new xe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var wi=class i extends ln{constructor(t=new Yo(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new V,l=new V,c=new Dt,u=new V,h=[],d=[],f=[],_=[];y(),this.setIndex(_),this.setAttribute("position",new xe(h,3)),this.setAttribute("normal",new xe(d,3)),this.setAttribute("uv",new xe(f,2));function y(){for(let E=0;E<e;E++)m(E);m(r===!1?e:0),C(),p()}function m(E){u=t.getPointAt(E/e,u);let M=o.normals[E],z=o.binormals[E];for(let D=0;D<=s;D++){let w=D/s*Math.PI*2,N=Math.sin(w),g=-Math.cos(w);l.x=g*M.x+N*z.x,l.y=g*M.y+N*z.y,l.z=g*M.z+N*z.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function p(){for(let E=1;E<=e;E++)for(let M=1;M<=s;M++){let z=(s+1)*(E-1)+(M-1),D=(s+1)*E+(M-1),w=(s+1)*E+M,N=(s+1)*(E-1)+M;_.push(z,D,N),_.push(D,w,N)}}function C(){for(let E=0;E<=e;E++)for(let M=0;M<=s;M++)c.x=E/e,c.y=M/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new mx[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var $o=class extends vs{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ru,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function So(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function gx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var or=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},lc=class extends or{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gh,endingEnd:gh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case xh:r=t,a=2*e-n;break;case _h:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case xh:o=t,l=2*n-e;break;case _h:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,_=(n-e)/(s-e),y=_*_,m=y*_,p=-d*m+2*d*y-d*_,C=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*_+1,E=(-1-f)*m+(1.5+f)*y+.5*_,M=f*m-f*y;for(let z=0;z!==a;++z)r[z]=p*o[u+z]+C*o[c+z]+E*o[l+z]+M*o[h+z];return r}},cc=class extends or{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},hc=class extends or{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Wn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=So(e,this.TimeBufferType),this.values=So(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:So(t.times,Array),values:So(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new hc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new cc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new lc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Io:e=this.InterpolantFactoryMethodDiscrete;break;case Ol:e=this.InterpolantFactoryMethodLinear;break;case va:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Io;case this.InterpolantFactoryMethodLinear:return Ol;case this.InterpolantFactoryMethodSmooth:return va}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&gx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===va,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let h=a*n,d=h-n,f=h+n;for(let _=0;_!==n;++_){let y=e[h+_];if(y!==e[d+_]||y!==e[f+_]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[h+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=Ol;var Ms=class extends Wn{constructor(t,e,n){super(t,e,n)}};Ms.prototype.ValueTypeName="bool";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=Io;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var uc=class extends Wn{};uc.prototype.ValueTypeName="color";var fc=class extends Wn{};fc.prototype.ValueTypeName="number";var dc=class extends or{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)Xi.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ko=class extends Wn{InterpolantFactoryMethodLinear(t){return new dc(this.times,this.values,this.getValueSize(),t)}};Ko.prototype.ValueTypeName="quaternion";Ko.prototype.InterpolantFactoryMethodSmooth=void 0;var bs=class extends Wn{constructor(t,e,n){super(t,e,n)}};bs.prototype.ValueTypeName="string";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=Io;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var pc=class extends Wn{};pc.prototype.ValueTypeName="vector";var mc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],_=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return _}return null}}},xx=new mc,gc=class{constructor(t){this.manager=t!==void 0?t:xx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};gc.DEFAULT_MATERIAL_NAME="__DEFAULT";var jo=class extends Qe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Qo=class extends jo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ka=new ye,du=new V,pu=new V,xc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ur,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;du.setFromMatrixPosition(t.matrixWorld),e.position.copy(du),pu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(pu),e.updateMatrixWorld(),Ka.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ka),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ka)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var _c=class extends xc{constructor(){super(new ko(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Nr=class extends jo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.target=new Qe,this.shadow=new _c}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Pc="\\[\\]\\.:\\/",_x=new RegExp("["+Pc+"]","g"),Lc="[^"+Pc+"]",vx="[^"+Pc.replace("\\.","")+"]",yx=/((?:WC+[\/:])*)/.source.replace("WC",Lc),Mx=/(WCOD+)?/.source.replace("WCOD",vx),bx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lc),Sx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lc),wx=new RegExp("^"+yx+Mx+bx+Sx+"$"),Tx=["material","materials","bones","map"],vc=class{constructor(t,e,n){let s=n||be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_x,"")}static parseTrackName(t){let e=wx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Tx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};be.Composite=vc;be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};be.prototype.GetterByBindingType=[be.prototype._getValue_direct,be.prototype._getValue_array,be.prototype._getValue_arrayElement,be.prototype._getValue_toArray];be.prototype.SetterByBindingTypeAndVersioning=[[be.prototype._setValue_direct,be.prototype._setValue_direct_setNeedsUpdate,be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[be.prototype._setValue_array,be.prototype._setValue_array_setNeedsUpdate,be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[be.prototype._setValue_arrayElement,be.prototype._setValue_arrayElement_setNeedsUpdate,be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[be.prototype._setValue_fromArray,be.prototype._setValue_fromArray_setNeedsUpdate,be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wx=new Float32Array(1);var mu=new ye,ta=class{constructor(t,e,n=0,s=1/0){this.ray=new No(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Dr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return mu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(mu),this}intersectObject(t,e=!0,n=[]){return yc(t,this,n,e),n.sort(gu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)yc(t[s],this,n,e);return n.sort(gu),n}};function gu(i,t){return i.distance-t.distance}function yc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)yc(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Mc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Mc);var St=Math.PI;function ut(i,t=0,e=0,n=0){let s=new on;return i.add(s),s.position.set(t,e,n),s}var Dc=new Map,Ex=new Si,Ax=new sr;function Cx(i){return typeof i=="object"?i:(Dc.has(i)||Dc.set(i,new $o({color:i})),Dc.get(i))}function de(i,t,e,n=0,s=0,r=0,o=1,a=1,l=1){let c=new gn(t,Cx(e));return i.add(c),c.position.set(n,s,r),c.scale.set(o,a,l),c}var Q=(i,t,e,n,s,r,o,a)=>de(i,Ex,a,t,e,n,s,r,o);function tn(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e.getContext("2d")}function vn(i,t=1){let e=new Xo(i);return e.colorSpace=rn,e.anisotropy=4,new ys({map:e,transparent:t<1,opacity:t,depthWrite:t===1})}var Ve=i=>new ys({color:i}),ne=(i,t,e,n,s,r,o)=>de(i,Ax,o,t,e,n,s,r,1);function ws(i,t,e,n,s,r,o=1,a=.5){let l=t.videoWidth||t.width,c=t.videoHeight||t.height,u=Math.max(s/l,r/c)*o;i.drawImage(t,(l-s/u)/2,(c-r/u)*a,s/u,r/u,e,n,s,r)}function Re(i,t,e,n,s,r,o){i.save(),i.translate(t,e),i.scale(n,s);let a=i.createRadialGradient(0,0,0,0,0,1);a.addColorStop(0,r),a.addColorStop(1,o),i.fillStyle=a,i.fillRect(-1,-1,2,2),i.restore()}function Ts(i,t){let e=i.getImageData(0,0,i.canvas.width,i.canvas.height),n=e.data;for(let s=0;s<n.length;s+=4){let r=(Math.random()-.5)*t;n[s]+=r,n[s+1]+=r,n[s+2]+=r}i.putImageData(e,0,0)}function Es(i,t,e,n){let s=i.createLinearGradient(0,0,0,e);for(let[r,o]of n)s.addColorStop(r,o);i.fillStyle=s,i.fillRect(0,0,t,e)}var ku=tn(128,128);Re(ku,64,64,64,64,"#000","#0000");function Ti(i,t,e,n,s,r=.35,o=.006){let a=vn(ku.canvas,r),l=ne(i,t,o,e,n,s,a);return l.rotation.x=-St/2,l}function cr(i,t,e,n,s,r,o=!1){let a=ut(i,t,0,e);a.rotation.y=n;let l=4.7,c=Math.round(s*124),u=584,h=tn(c,u);if(Es(h,c,u,o?[[0,"#171114"],[.43,"#281b19"],[1,"#160f12"]]:[[0,"#15121b"],[.5,"#29212a"],[1,"#100e16"]]),o)for(let f=0;f<101;f++){let _=f*7;if(Math.abs(_-c/2)<c*.255)continue;let y=h.createLinearGradient(_,0,_+7,0);y.addColorStop(0,"#130c10"),y.addColorStop(.26,"#593929"),y.addColorStop(.55,"#3d271d"),y.addColorStop(1,"#221714"),h.fillStyle=y,h.fillRect(_,0,7,u)}for(let f of r){let _=c/2+f*124;Re(h,_,300,253,362,"#fda43c54","#e68b1800"),Re(h,_,222,174,278,"#ffb64366","#ff8a0d00"),Re(h,_,139,93,175,"#ffca6388","#ffb33a00"),Re(h,_,113,47,91,"#ffe491a8","#ffc34d00");let y=ut(a,f,4.61,1.32);Q(y,0,.036,0,.067,.11,.07,2695464);let m=ut(y,0,-.06,0);m.rotation.x=.58,de(m,new _n(.076,.076,.215,16),3613979,0,-.05,0),de(m,new _n(.068,.068,.007,16),Ve(16770447),0,-.161,0)}if(o)for(let f of[-1,1]){let _=c*.5+f*253;Re(h,_,275,133,270,"#ff9a2591","#ffb30a00"),Re(h,_,275,54,163,"#ffd351ae","#ffaa1300");for(let y of[1.41,2.76])Q(a,f*y,2.35,.012,.018,4.7,.02,13997899);Br(a,2.04*f,2.47)}else for(let f=0;f<2;f++){let _=(f?1:-1)*(s/2-1.2);Re(h,c/2+_*124,280,163,277,"#ffaf3794","#fe8e0000"),Br(a,_,2.35)}let d=h.createLinearGradient(0,u-60,0,u);return d.addColorStop(0,"#ff910000"),d.addColorStop(1,"#ffab3955"),h.fillStyle=d,h.fillRect(0,u-60,c,60),Ts(h,8),ne(a,0,l/2,0,s,l,vn(h.canvas)),Q(a,0,4.67,1.32,s-.15,.045,.045,2103322),Q(a,0,.055,.015,s,.11,.032,2299937),Q(a,0,.115,.021,s,.015,.035,Ve(16760404)),a}function zu(i,t){let n=tn(1792,2016),s=n.canvas.width,r=n.canvas.height;if(n.fillStyle=t?"#130f16":"#201311",n.fillRect(0,0,s,r),t)for(let o=0;o<16;o++)n.fillStyle="#24191b",n.fillRect(o*112,0,5,r);else{for(let o=0;o<s;o+=31)for(let a=-Math.random()*340;a<r;a+=340){let l=27+Math.random()*14;n.fillStyle="rgb("+Math.floor(l*1.32)+","+Math.floor(l*.88)+","+Math.floor(l*.75)+")",n.fillRect(o,a,30.25,339);for(let c=0;c<23;c++){let u=o+Math.random()*30;n.strokeStyle=c%2?"#09040935":"#ffb56711",n.lineWidth=Math.random()*1.7,n.beginPath(),n.moveTo(u,a),n.bezierCurveTo(u+1,a+84,u-2,a+245,u,a+339),n.stroke()}}for(let o of[-1,1]){for(let a of[-5,-1,2,5,8])Re(n,(8+7.5*o)*112,(a+8)*112,250,185,"#ffac3b61","#ff8e0000");for(let a of[-1,1])Re(n,(8+2*o)*112,(8+1.52*a)*112,259,375,"#ffa83975","#f5941600"),Re(n,(8+2*o)*112,(8+1.4*a)*112,61,217,"#ffbc484e","#ffb05500");Re(n,8*112,(8+7.56*o)*112,450,256,"#ffbd5833","#fff8df00")}Re(n,8*112,12*112,455,366,"#ffb95e45","#ffa63200");for(let[o,a,l,c,u]of[[4.8,6.83,6.4,2.34,52],[7.05,8.99,1.9,.76,24]])n.shadowBlur=u,n.shadowColor="#0b0604cc",n.fillStyle="#120b0a",n.fillRect(o*112,a*112,l*112,c*112),n.shadowBlur=0}Ts(n,t?3:6),ne(i,0,t?4.7:0,1,16,18,vn(n.canvas)).rotation.x=t?St/2:-St/2}var Yi=Ve(16772522),Uc=11890738,Ss=new rr(1,10,7),Nc=tn(96,96);Re(Nc,48,48,48,48,"#ff910047","#ff710000");Re(Nc,48,48,19,19,"#ffbf33c7","#ff8f0000");var cn=vn(Nc.canvas,.88);cn.blending=Ro;cn.side=kn;function Br(i,t,e){let n=ut(i,t,e,.096);Q(n,0,0,-.03,.135,1.29,.101,7951416),de(n,new _n(.048,.048,.94,12),Yi,0,0,.084);for(let s of[-1,1])de(n,new _n(.062,.062,.143,14),Uc,0,s*.537,.084);ne(n,0,0,.154,.67,2.1,cn)}function qi(i,t,e,n,s,r,o){let a=[];for(let l=0;l<=r;l++){let c=l/r,u=e-o*Math.sin(c*St),h=t+(c-.5)*s;a.push(new V(h,u,n)),de(i,Ss,Yi,h,u-.036,n,.023,.036,.023),ne(i,h,u-.037,n+.026,.39,.39,cn)}de(i,new wi(new ii(a),r*2,.008,4,!1),3481623)}function Rx(i,t,e,n,s){let r=ut(i,t,.32,e);de(r,new _n(.105,.11,n,18),16764806,0,n/2,0),de(r,new _n(.108,.108,.019,18),Uc,0,.017,0),de(r,new _n(.103,.103,.01,18),Ve(16770704),0,n,0);let o=de(r,Ss,Yi,0,n+.059,0,.022,.061,.022),a=ne(r,0,n+.08,.04,.85,.85,cn);s.push({flame:o,glow:a})}function ra(i,t,e){let n=ut(i,t,.32,e),s=[[.12,0],[.16,.019],[.2,.23],[.17,.34],[.095,.42],[.093,.53],[.108,.55]];de(n,new Zo(s.map(r=>new Dt(...r)),18),4744025);for(let r of[.08,.51])de(n,new _n(r<.1?.178:.1,r<.1?.178:.1,.023,18),Uc,0,r,0);for(let r=0;r<10;r++){let o=r*2.4,a=.126+.19*(r%4)/3,l=new V(Math.cos(o)*a,.88+.28*Math.sin(r*2.2)*.48,Math.sin(o)*a),c=new V(l.x*.26,.665,l.z*.26);de(n,new wi(new ii([new V(0,.49,0),c,l]),5,.008,5,!1),5661495);let u=de(n,Ss,5792561,c.x*2,.74,c.z*2,.047,.127,.027);u.rotation.y=-o,u.rotation.z=-.95;let h=ut(n,...l.toArray());h.rotation.y=-o,h.rotation.z=-.7;for(let d=0;d<6;d++){let f=d*St/3;de(h,Ss,[15952252,13312855,14894696,16300451][r%4],.04*Math.sin(f),0,.04*Math.cos(f),.045,.071,.034).rotation.y=f}de(h,Ss,16760408,0,.041,0,.028,.028,.028)}}function Vu(i){let t=[],e=[],n=[];i.background=new jt("#cabfb4"),i.add(new Qo(16767922,16233872,1.33));let s=new Nr(16768687,1.84);s.position.set(-4,8,4),i.add(s);let r=new Nr(16760926,2.24);r.position.set(5,5,-7),i.add(r),zu(i,!1),zu(i,!0);let o=cr(i,0,.41,0,5.65,[0],!0),a=cr(i,0,-.41,St,5.65,[-1.17,1.17],!0);Q(i,0,2.35,0,5.643,4.7,.816,2234392);let l=cr(i,-8,1,St/2,18,[-4.4,-1.3,1.8,4.9]),c=cr(i,8,1,-St/2,18,[-4.9,-1.8,1.3,4.4]),u=cr(i,0,-8,0,16,[-5.55,5.55]),h=cr(i,0,10,St,16,[-5.3,0,5.3]);for(let[x,A,F,R,L]of[[0,0,6.44,2.36,.32],[0,1.38,1.92,.79,.77]])Q(i,x,.04,A,F-.12,.08,R-.1,5525063),Q(i,x,L/2+.035,A,F,L-.07,R,5057565),Q(i,x,L+.005,A,F+.018,.018,R+.018,11895102),Q(i,x,.052,A,F-.065,.019,R-.06,Ve(16759124));let d=[];for(let x of[-1,1]){qi(o,x*1.49,4.24,.21,2.97,13,.51),qi(a,x*1.49,4.24,.21,2.97,13,.51);for(let A of[l,c])qi(A,x*4.45,4.18,.26,8.9,26,.58);qi(h,x*3.89,4.24,.21,7.78,25,.43),ra(i,2.48*x,.745);for(let[A,F,R]of[[1.43,.75,.43],[1.71,.94,.27],[1.91,.7,.54],[2.91,.83,.24]])Rx(i,A*x,F,R,d)}function f(x,A){for(let F=0;F<d.length;F++){let{flame:R,glow:L}=d[F],O=.92+.11*Math.sin(x*5.1+F*17)+.085*Math.sin(x*8+F*5);R.scale.y=.06*O,L.scale.setScalar(.84*O),L.quaternion.copy(A.quaternion)}}let _=tn(1024,386),y=vn(_.canvas),m=ut(i,0,1.075,1.42);m.rotation.x=-.18,Q(m,0,0,0,1.78,.68,.058,2236711);let p=ne(m,0,0,.031,1.76,.665,y);p.userData.id=0,t.push(p);function C(x,A,F,R,L,O,P=!1){let k=ut(x,F,R,0),v=tn(320,400);v.shadowBlur=14,v.shadowColor="#000",v.fillRect(26,26,268,348),ne(k,.018,-.028,.009,L*1.16,O*1.13,vn(v.canvas,.45)),Q(k,0,0,.044,L,O,.071,P?15316575:13014869);let T=ne(k,0,0,.081,L-.046,O-.046,Ve(16114362));T.userData.id=A,t.push(T);let U=tn(600,778),Z=vn(U.canvas),H=ne(k,0,0,.085,L-.164,O-.164,Z);H.userData.id=A,t.push(H),e.push({g:U,m:Z,id:A}),n[A]||(n[A]=H),P||(Q(k,0,-O/2-.115,.026,.39,.112,.04,12621399),Q(k,0,-O/2-.102,.048,.23,.014,.002,6578264),Q(k,0,-O/2-.134,.048,.16,.007,.002,7959656))}C(o,0,0,2.52,1.69,2.13,!0);for(let x=0;x<4;x++)C(l,x+1,-4.4+x*3.1,1.87,1.24,1.58),C(c,5+x,-4.9+x*3.1,1.87,1.24,1.58);C(a,5,-1.17,2.17,1.38,1.76,!0),C(a,8,1.17,2.17,1.38,1.76,!0),C(u,3,-5.55,1.9,1.29,1.64),C(u,7,5.55,1.9,1.29,1.64),C(h,1,-5.3,1.94,1.42,1.83),C(h,6,5.3,1.94,1.42,1.83);let E=tn(1024,512),M=vn(E.canvas);ne(h,0,2.12,.014,5,2.5,M);let z=tn(960,540),D=vn(z.canvas);Q(u,0,2.25,.06,4.94,2.84,.1,2105122);let w=ne(u,0,2.25,.121,4.8,2.7,D);w.userData.id=9,t.push(w);let N=ut(i,0,0,-3.71);Ti(N,0,0,4.1,1.58,.32);for(let x of[-1,1])Q(N,x*1.06,.214,0,.085,.42,.44,6635562),Ti(N,x*1.06,0,.38,1,.56);Q(N,0,.379,0,2.57,.082,.395,11367222);for(let x of[-1,0,1]){let A=Q(N,0,.466,x*.175,2.72,.095,.166,9849395);A.userData.id=9,t.push(A)}function g(x,A){for(let{g:R,m:L,id:O}of e)ws(R,A[O],0,0,600,778,1,A[O].src.startsWith("data:image/webp")?[.46,.09,.5,.25,.5,.16,.35,.19,.21][O]:.5),L.map.needsUpdate=!0;let F=_;F.fillStyle="#221714",F.fillRect(0,0,1024,386),F.strokeStyle="#b69c74",F.lineWidth=5,F.strokeRect(17,17,990,352),F.textAlign="center",F.fillStyle="#ebc99a",F.font="42px Georgia",F.fillText("\u2661",512,86),F.fillStyle="#fff9ed",F.font="italic 91px Georgia,serif",F.fillText("For "+x.to,512,188,930),F.font="43px Georgia,serif",F.fillText(x.note,512,266,910),F.font="italic 39px Georgia",F.fillText("With love, "+x.from,512,329,900),y.map.needsUpdate=!0,F=E,F.fillStyle="#291a18",F.fillRect(0,0,1024,512),F.textAlign="center",F.fillStyle="#ffd892",F.font="108px Georgia,serif",F.fillText("Our Museum",512,235),F.font="italic 52px Georgia,serif",F.fillText(x.from+"  &  "+x.to,512,336,920),M.map.needsUpdate=!0}return{flicker:f,hits:t,nodes:n,screen:z,sm:D,update:g}}var zr=new V;function Rn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;zr.copy(t),zr[n]=0,zr.normalize();let c=.5*o/(o+a),u=1-zr.angleTo(i)/l;return Math.sign(zr[e])===1?u*c:a/(o+a)+c+c*(1-u)}var oa=class extends Si{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new V,l=new V,c=new V(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,f=u.length/6,_=new V,y=.5/s;for(let m=0,p=0;m<u.length;m+=3,p+=2)switch(a.fromArray(u,m),l.copy(a),l.x-=Math.sign(l.x)*y,l.y-=Math.sign(l.y)*y,l.z-=Math.sign(l.z)*y,l.normalize(),u[m+0]=c.x*Math.sign(a.x)+l.x*r,u[m+1]=c.y*Math.sign(a.y)+l.y*r,u[m+2]=c.z*Math.sign(a.z)+l.z*r,h[m+0]=l.x,h[m+1]=l.y,h[m+2]=l.z,Math.floor(m/f)){case 0:_.set(1,0,0),d[p+0]=Rn(_,l,"z","y",r,n),d[p+1]=1-Rn(_,l,"y","z",r,e);break;case 1:_.set(-1,0,0),d[p+0]=1-Rn(_,l,"z","y",r,n),d[p+1]=1-Rn(_,l,"y","z",r,e);break;case 2:_.set(0,1,0),d[p+0]=1-Rn(_,l,"x","z",r,t),d[p+1]=Rn(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),d[p+0]=1-Rn(_,l,"x","z",r,t),d[p+1]=1-Rn(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),d[p+0]=1-Rn(_,l,"x","y",r,t),d[p+1]=1-Rn(_,l,"y","x",r,e);break;case 5:_.set(0,0,-1),d[p+0]=Rn(_,l,"x","y",r,t),d[p+1]=1-Rn(_,l,"y","x",r,e);break}}};var Yn={landing:"Upstairs hall",gaming:"Gaming basement",lounge:"Living room",kitchen:"Kitchen & dining",study:"Reading room",bedroom:"Bedroom",bath:"Bathroom",wc:"Toilet",garden:"Misty meadow",museum:"Our museum",castle:"Lantern library"},Kt=4268318,Se=9916717,Oe=2299161,Mt=14192705,He=9578306,Mn=3433565,Xn=6764898,hn=3360855,In=Ve(16760408),Fc=new Map,Ai=(i,t)=>(Fc.has(i)||Fc.set(i,t()),Fc.get(i)),$t=(i,t,e,n,s,r,o,a)=>de(i,Ss,a,t,e,n,s,r,o),Et=(i,t,e,n,s,r,o,a=s)=>de(i,Ai("c"+[s,r,a],()=>new _n(a,s,r,16)),o,t,e,n),Qt=(i,t,e,n,s,r,o,a,l=.08)=>de(i,Ai("r"+[s,r,o,l],()=>new oa(s,r,o,1,l)),a,t,e,n),bn=(i,t,e,n,s,r,o,a=St*2)=>de(i,Ai("t"+[s,r,a],()=>new Jo(s,r,6,32,a)),o,t,e,n);function Ji(i,t,e){let n=tn(i,t);return e(n,i,t),vn(n.canvas)}function Je(i,t,e,n,s,r,o,a="#371b16"){let l=Ai("l"+[t,r,o,a],()=>Ji(440,Math.round(440*o/r),(c,u,h)=>{c.fillStyle=a,c.fillRect(0,0,u,h),c.lineWidth=3,c.strokeStyle="#cd924f",c.strokeRect(4,4,u-8,h-8),c.fillStyle="#ffd593",c.font="bold "+Math.floor(h*.45)+"px Georgia",c.textAlign="center",c.textBaseline="middle",c.fillText(t,u/2,h*.53,u-28)}));return ne(i,e,n,s,r,o,l)}function Ge(i,t,e,n,s=0){let r=ut(i,t,e,n);return r.rotation.y=s,r}function Ix(i,t,e,n){let s=Ai("floor"+[t,n],()=>Ji(1200,1200,(r,o,a)=>{r.fillStyle="#160c0e",r.fillRect(0,0,o,a);let l=n?68:29,c=n?l:l*7;for(let u=0;u<o;u+=l)for(let h=n?0:-Math.random()*c;h<a;h+=c){let d=Math.floor(Math.random()*13);if(r.fillStyle="rgb("+(n?[22+d,42+d,46+d]:[54+d,27+d,20+d])+")",r.fillRect(u,h,l-1,c-1),!n)for(let f=0;f<14;f++)r.fillStyle=f%2?"#ffbf6e10":"#15071226",r.fillRect(u+Math.random()*l,h,1,c)}for(let u of[.18,.5,.82])for(let h of[.05,.57,.96])Re(r,o*u,a*h,300,300,"#ffa64144","#e8892600");Ts(r,7)}));ne(i,0,0,0,t,e,s).rotation.x=-St/2}function Oc(i,t,e,n,s,r=!0){let o=Ai("w"+[t,e,n,s],()=>Ji(Math.min(1600,t*112),640,(a,l,c)=>{a.fillStyle=n,a.fillRect(0,0,l,c),Es(a,l,c,[[0,"#0a0509e3"],[.45,"#1d0b1000"],[1,"#140b10b0"]]);let u=l/(t*1.1);for(let h=0;h<l;h+=u)a.lineWidth=2,a.strokeStyle="#10080b95",a.strokeRect(h,0,u,c),s||(a.fillStyle="#261619",a.fillRect(h,c*.72,u,c*.28),a.strokeStyle="#8d542d",a.strokeRect(h+7,c*.74,u-14,c*.23));if(s)for(let h=0;h<c;h+=c/10)a.fillStyle="#160c1770",a.fillRect(0,h,l,2);for(let h of[.13,.5,.87])Re(a,l*h,c*.5,l*.24,360,"#f78c2666","#ff8b1a00"),Re(a,l*h,c*.57,l*.14,210,"#ffb33d63","#ffa34400");Ts(a,9)}));ne(i,0,e/2,0,t,e,o);for(let[a,l,c]of[[.09,.18,Kt],[.19,.018,Mt],[e-.1,.2,Kt],[e-.24,.024,Mt],[e*.28,.09,Kt]])Q(i,0,a,.024,t,l,.055,c);if(r&&t>7)for(let a of[-1,1])Br(i,t*.37*a,2.35)}function Ei(i,t,e,n,s,r="#78283b"){let o=Ai("rug"+r,()=>Ji(800,580,(a,l,c)=>{a.fillStyle=r,a.fillRect(0,0,l,c),a.strokeStyle="#cc854b",a.lineWidth=3;for(let h of[6,12,45,52,55])a.strokeRect(h,h,l-2*h,c-2*h);function u(h,d,f){a.beginPath(),a.moveTo(h,d-f*.72),a.lineTo(h+f,d),a.lineTo(h,d+f*.72),a.lineTo(h-f,d),a.closePath(),a.stroke()}for(let h=26;h<l;h+=25)for(let d of[28,552])u(h,d,10);for(let h=58;h<540;h+=21)for(let d of[28,772])u(d,h,10);for(let h=100;h<=700;h+=100)for(let d=90;d<=490;d+=100)u(h,d,30),u(h,d,14);a.fillStyle="#47232b";for(let h of[262,247,222,120,106,44])u(400,290,h),h===262&&a.fill();Ts(a,30)}));ne(i,t,.012,e,n,s,o).rotation.x=-St/2}function yn(i,t,e,n,s=1){let r=ut(i,t,e,n);r.scale.setScalar(s),Et(r,0,.21,0,.175,.42,10048055,.243),Et(r,0,.41,0,.25,.05,Mt),Et(r,0,.44,0,.232,.01,Oe);for(let o=0;o<13;o++){let a=o*2.4,l=.07+.21*(o%5)/4,c=.93-l*1.4+.16*Math.cos(o*7),u=Ge(r,0,.42,0,a);$t(u,l*.72,c*.51,0,.019,c*.57,.019,5662521).rotation.z=-l*1.7,$t(u,l,c,0,.115,.295,.066,[5998910,3961922,8886343][o%3]).rotation.z=-l*3}Ti(i,t,n,1.1*s,.95*s,.7,e+.013)}function Zi(i,t,e,n,s=1){let r=ut(i,t,e,n);r.scale.setScalar(s),Et(r,0,.035,0,.22,.07,Mt),Et(r,0,.29,0,.043,.55,Mt),Et(r,0,.62,0,.315,.37,In,.197),Et(r,0,.432,0,.321,.017,Se),Et(r,0,.81,0,.201,.022,Se),ne(r,0,.59,.33,1.67,1.55,cn)}function Hu(i,t,e,n){Et(i,t,(4.4+e)/2,n,.018,4.4-e,Mt),Et(i,t,e,n,.395,.28,11690288,.11),Et(i,t,e-.13,n,.393,.02,In),$t(i,t,e-.167,n,.13,.14,.13,Yi),ne(i,t,e-.16,n+.14,1.5,1.45,cn)}function qn(i,t,e,n,s,r=.8){let o=ut(i,t,0,e);Qt(o,0,r-.058,0,n,.116,s,Se,.025),Q(o,0,r-.127,0,n-.046,.028,s-.046,Mt);for(let a of[-1,1])for(let l of[-1,1]){let c=a*(n/2-.132),u=l*(s/2-.132);Q(o,c,r*.45,u,.1,r*.9,.1,Kt),Q(o,c,.06,u,.113,.12,.113,Mt)}return Ti(o,0,0,n*1.6,s*1.66,.66,.018),o}function kr(i,t,e,n,s=He){Et(i,t,e+.086,n,.076,.17,s,.089),Et(i,t,e+.173,n,.076,.004,Kt),bn(i,t+.09,e+.095,n,.05,.014,s)}function Bc(i,t,e,n=0,s=Mn){let r=Ge(i,t,0,e,n);qn(r,0,0,.57,.55,.46),Qt(r,0,.492,0,.59,.1,.58,s),Qt(r,0,.79,-.26,.6,.66,.125,s),Q(r,0,1.096,-.26,.58,.025,.13,Mt)}function hr(i,t,e,n,s,r){let o=Ge(i,t,0,e,r);Ti(o,0,0,n*1.57,2.1,.72,.02),Qt(o,0,.24,0,n,.38,1.02,s,.1),Qt(o,0,.7,-.42,n,1,.24,s,.12);for(let a of[-1,1])Qt(o,a*(n/2-.13),.54,0,.26,.6,1.02,s,.1),Qt(o,a*(n/4-.12),.473,.06,n/2-.26,.172,.82,s),Qt(o,a*(n/4-.12),.874,-.245,n/2-.26,.674,.284,s,.125).rotation.x=-.12,Qt(o,a*(n/2-.53),.828,.052,.54,.54,.235,a>0?12280880:He,.105).rotation.z=.29*a,$t(o,a*(n/2-.53),.83,.18,.045,.045,.019,Mt);return o}function aa(){return Ai("sky",()=>Ji(1080,720,(i,t,e)=>{Es(i,t,e,[[0,"#0c112b"],[.55,"#393463"],[1,"#c87473"]]);for(let n=0;n<350;n++)i.fillStyle=n%4?"#f7dda2":"#f9bb7d",i.fillRect(Math.random()*t,Math.random()*e*.78,2+n%3,2+n%3);Re(i,720,194,196,196,"#fcda9355","#ffe59a00"),i.fillStyle="#ffda8a",i.beginPath(),i.arc(720,194,54,0,St*2),i.fill();for(let n=0;n<2;n++)for(let s=-5;s<t;s+=43){let r=450+Math.random()*130+n*71;i.fillStyle=n?"#15152a":"#27233e",i.fillRect(s,r,52,300);for(let o=0;o<3;o++)for(let a=0;a<10;a++)i.fillStyle=Math.random()>.7?"#ffb159":"#131627",i.fillRect(s+7+13*o,r+10+17*a,6,8)}}))}function la(i,t,e,n,s,r,o=!1){let a=ut(i,t,e,.06);Q(a,0,s/2,0,n,s,.33,Kt);for(let l of[-1,1])Q(a,l*(n/2-.04),s/2,.124,.115,s,.53,Se),Q(a,l*(n/2-.04),s/2,.4,.026,s,.02,Mt);for(let l=0;l<=r;l++){let c=.083+(s-.159)*l/r;if(Q(a,0,c,.126,n,.096,.558,Kt),Q(a,0,c+.019,.409,n,.014,.014,Mt),l===r)break;let u=(s-.159)/r-.086,h=Ai("book"+[l%4,n,o&&l===2],()=>Ji(720,136,(d,f,_)=>{d.fillStyle="#221212",d.fillRect(0,0,f,_);for(let y=2;y<f-1;){let m=Math.ceil((.075+.09*Math.random())/n*f),p=Math.floor(7+Math.random()*28);if(!(o&&l===2&&y+m>323&&y<397)){d.fillStyle=["#96313a","#2c4d50","#b8673d","#583048","#b58947","#464269","#305d41","#683223"][Math.floor(Math.random()*8)],d.fillRect(y,p,m-2,_-p),d.fillStyle="#f2bf72";for(let C of[p+7,p+13,_-12,_-8])d.fillRect(y,C,m-2,1.9);d.fillStyle="#e8bd87";for(let C=0;C<3;C++)d.fillRect(y+m*.18,p+24+C*4,m*.58,1.7);d.fillStyle="#15071450",d.fillRect(y,p,m*.16,_-p)}y+=m}Es(d,f,_,[[0,"#120603ae"],[.5,"#1e0b0800"],[1,"#270f1190"]])}));ne(a,0,c+.046+u/2,.335,n-.16,u,h)}return Q(a,0,s+.026,.13,n+.17,.111,.647,Se),a}function Px(i){let t=ut(i,0,3.17,.16);for(let e=0;e<7;e++){let n=Ge(t,(e-3)*.425,0,0,(3-e)*.076),s=[8614586,16292521,7110843,14980930,14136412,4167295,9327550][e],r=[7889012,Kt,Oe,9715497,14196820,6371624,Oe][e];Et(n,0,.021,0,.193,.042,Xn),$t(n,0,.172,0,.125,.136,.092,s),$t(n,0,.396,0,.175,.169,.161,15115640),$t(n,0,.459,-.033,.183,.16,.18,r);for(let o=-2;o<=2;o++)$t(n,o*.055,.482+.048*Math.abs(Math.sin(o+e)),.112,.063,.073,.059,r);for(let o of[-1,1])$t(n,o*.06,.38,.153,.016,.022,.012,Oe),$t(n,o*.092,.345,.134,.022,.014,.012,14181212),$t(n,o*.078,.073,.054,.059,.039,.072,Oe),$t(n,o*.126,.18,.01,.043,.087,.04,s).rotation.z=o*.55;$t(n,0,.331,.151,.022,.009,.008,He),Je(n,["RM","Jin","SUGA","j-hope","Jimin","V","JK"][e],0,.155,.101,.17,.075,"#372343")}return t}function Gu(i,t,e,n,s,r){let o=new on,a=[],l=[],c=[],u=[],h=null,d=()=>{};function f(R,L,O,P,k=!1){let v={key:R,label:typeof L=="function"?L:()=>L,fn:P,door:k};if(O)for(let T of Array.isArray(O)?O:[O])T.userData.action=v;return a.push(v),v}let _=i==="castle",y=i==="garden",m=i==="bath"||i==="wc",[p,C,E]=_?[19,31,12.6]:i==="wc"?[6.6,8,3.9]:y?[13,13,8]:[11.8,11.6,4.38],[M,z,D,w]=[Ge(o,0,0,-C/2),Ge(o,p/2,0,0,-St/2),Ge(o,0,0,C/2,St),Ge(o,-p/2,0,0,St/2)];function N(R,L,O){return buildStyledDoor({ut,Q,Kt:$t,wt:Et,Je,f,V,Ye:Ve},R,L,O,Yn[O],n,u)}function g(R,L,O,P,k=.27){l.push([R-O/2-k,R+O/2+k,L-P/2-k,L+P/2+k])}function x(R,L,O,P,k){let v=ut(R,L,O,.21),T=[],U=[],Z=ne(v,0,0,.01,P,k,aa());ne(v,0,0,.033,P,k,climate.glass);Q(v,0,-k/2,.1,P+.28,.1,.36,Se);for(let H of[-1,1]){Q(v,H*P/2,0,.04,.12,k+.1,.15,Kt),Q(v,0,H*k/2,.04,P+.1,.085,.14,Kt);let lt=ut(v,H*P/2,0,.082);U.push([lt,H]);for(let Y of[0,.5,1])Q(lt,-H*P/2*Y,0,0,.054,k,.06,Kt);for(let Y of[-.5,0,.5])Q(lt,-H*P/4,Y*k,0,P/2,.047,.056,Kt);let B=ut(v,H*(P/2+.13),0,.252);T.push(B),B.scale.x=t.curtains?1:.21;for(let Y=0;Y<12;Y++){let $=(Y+.5)/12;Qt(B,-H*(P/2+.13)*$,-.034,.027*Math.sin(8*$*St),(P/2+.13)/12+.044,k+.42+.043*Math.cos(Y*1.2),.1,Y%2?7153205:9451336,.037)}Q(B,-H*(P/4+.066),-k*.26,.093,P/2+.15,.044,.02,Mt)}Q(v,0,k/2+.18,.25,P+.74,.05,.05,Mt),f("curtains",()=>t.curtains?"Open curtains":"Draw curtains",v,()=>{t.curtains=!t.curtains,t.curtains&&(t.window=!1)}),f("window",()=>t.window?"Close window":"Open window",[Z,...U.map(([H])=>H)],()=>{t.curtains=!1,t.window=!t.window}),c.push(H=>{for(let lt of T)lt.scale.x+=((t.curtains?1:.21)-lt.scale.x)*H;for(let[lt,B]of U)lt.rotation.y+=((t.window?B*.99:0)-lt.rotation.y)*H})}let A=[.78,1.46,-.13,3.94,.2],F=()=>{};if(!y){Ix(o,p,C,m);ne(o,0,E,0,p,C,Ve(1839381)).rotation.x=St/2;let R=m?"#273942":i==="bedroom"?"#592b41":["kitchen","study"].includes(i)?"#263736":"#523131";for(let L of[M,D,w,z])if(L===z&&(i==="lounge"||i==="gaming")||L===w&&(i==="lounge"||i==="landing")){let O=i==="lounge"?L===z?"landing":"gaming":"lounge";for(let k of[-1,1])Oc(ut(L,k*3.87,0,0),3.86,E,R,!1,!1),Q(L,1.95*k,E/2,.063,.152,E,.168,Se),Q(L,1.9*k,E/2,.151,.031,E,.014,Mt);Q(L,0,4.069,.024,3.87,.61,.11,Kt);let P=Je(L,Yn[O],0,3.981,.09,2.32,.434);f("walk"+O,"Walk to "+Yn[O].toLowerCase(),P,()=>n(O))}else Oc(L,L===w||L===z?C:p,E,R,m,L!==M&&!_);if(_)N(D,0,"study");else{for(let L of[-4,-2,0,2,4])Q(o,L,E-.096,0,.151,.22,C,Kt);if(!m)for(let L of[-2.91,2.91])qi(M,L,3.998,.31,5.8,23,.47);Hu(o,0,3.46,.4),["lounge","landing","gaming"].includes(i)||N(D,0,i==="kitchen"?"lounge":"landing")}}if(i==="landing"){A=[.83,1.18,.13,4.28,.17],N(M,-3.55,"bedroom"),N(M,2.2,"study"),N(z,2.25,"bath"),x(M,0,2.24,3.19,2.54),Ei(o,0,-.67,4.47,7.59,"#623257");let R=qn(o,0,-5.04,3.29,.82,.84);for(let L of[-1,1])Zi(R,L*1.16,.84,0);ra(ut(R,0,.52,0),0,0),g(0,-5.04,3.29,.82),hr(o,4.51,.06,2.53,Xn,-St/2),h=[4.51,.06,-St/2],g(4.51,.06,1.03,2.54),yn(o,-4.72,0,-4.28,1.62),(()=>{let st=qn(o,4.42,-4.15,.84,.68,.82);Zi(st,0,.82,0);g(4.42,-4.15,.9,.75)})(),Je(M,"First floor",0,3.76,.439,1.88,.435),f("study","Reading room \xB7 secret shelf",null,()=>n("study"))}if(i==="gaming"){A=[1.09,1.51,.18,4.28,.156];let R=Ve(10963455),L=Ve(14132223);for(let P of[M,D,w]){for(let k of[.23,4.012])Q(P,0,k,.121,11.61,.042,.048,R);for(let k=-5;k<=5;k++)Q(P,k,.49,.056,.018,.518,.037,Xn)}Ei(o,0,-1,7.716,5.66,"#492057"),Je(M,"P L A Y E R     1    +    2",0,3.51,.18,3.56,.528,"#4b1b65");let O=[];for(let P of[-1,1]){let k=P<0?R:L,v=P<0?6893982:11961033,T=ut(o,P*2.204,0,-4.22),U=qn(T,0,0,4.14,1.96,1.045);Q(U,0,.971,.993,4.079,.044,.031,k);for(let $=0;$<4;$++)Q(T,1.532*P,.16+$*.22,0,.76,.202,1.744,hn),Q(T,1.532*P,.18+$*.22,.886,.41,.022,.028,k);let Z=ut(T,1.506*P,1.066,.123);Qt(Z,0,.721,0,.773,1.444,1.11,1643558),Q(Z,0,.726,.566,.702,1.35,.035,2692670);for(let $=0;$<3;$++){let it=ut(Z,0,.283+.451*$,.604);O.push(it),bn(it,0,0,0,.198,.018,k),$t(it,0,0,.017,.06,.06,.035,v);for(let st=0;st<7;st++){let bt=ut(it);bt.rotation.z=st*St*2/7,$t(bt,.107,0,0,.076,.026,.011,v).rotation.z=.42}}let H=ut(T,-P*.287,2.021,-.33);Q(H,0,-.498,-.05,.1,.912,.11,Oe),Q(H,0,-.929,0,.731,.057,.42,hn),Qt(H,0,0,0,2.288,1.362,.147,1381154);let lt=Ji(720,400,($,it,st)=>{Es($,it,st,[[0,"#130e35"],[.55,P<0?"#8335bd":"#b78ad4"],[1,"#311b61"]]);for(let bt=0;bt<137;bt++)$.fillStyle="#ffe7a3",$.fillRect(Math.random()*it,Math.random()*st*.65,2,2);$.fillStyle=P<0?"#ef76d4":"#fbe0a3",$.beginPath(),$.arc(360,195,93,0,2*St),$.fill();for(let bt=0;bt<3;bt++){$.fillStyle=["#673a91","#412562","#211430"][bt],$.beginPath(),$.moveTo(0,st);for(let Ft=0;Ft<=24;Ft++)$.lineTo(30*Ft,230+41*bt+36*Math.sin(Ft*1.25+bt)+Math.random()*20);$.lineTo(it,st),$.fill()}$.fillStyle="#ffe0bb",$.font="bold 36px Georgia",$.textAlign="center",$.fillText(P<0?"Purple  /  P1":"Lavender  /  P2",360,369)});ne(H,0,0,.077,2.18,1.24,lt),Q(H,0,-.657,.079,1.95,.02,.011,k),Q(T,-.219*P,1.067,.544,2.098,.037,.73,2495539);let B=ut(T,-.32*P,1.105,.563);Q(B,0,0,0,1.23,.038,.435,v);for(let $=0;$<5;$++)for(let it=0;it<14;it++)Q(B,(it-6.5)*.084,.033,($-2)*.079,.071,.042,.066,(it+$)%6?Oe:k);$t(T,.578-.267*P,1.13,.568,.109,.067,.174,v),kr(T,-P*1.631,1.049,.424,v);let Y=Ge(T,-.242*P,0,1.677,St+.24*P);Et(Y,0,.26,0,.085,.52,hn);for(let $=0;$<5;$++){let it=Ge(Y,0,0,0,$*St*.4);Q(it,.209,.12,0,.49,.063,.067,Oe),$t(it,.419,.068,0,.069,.069,.069,Oe)}Qt(Y,0,.512,0,.855,.191,.806,v),Qt(Y,0,1.145,-.344,.799,1.299,.253,2364718,.12);for(let $ of[-1,1])Qt(Y,$*.34,1.207,-.36,.123,1.12,.28,v),Q(Y,$*.441,.759,0,.071,.065,.58,v);Je(Ge(Y,0,1.326,-.479,St),P<0?"P1":"P2",0,0,0,.42,.246,"#622682");for(let $=0;$<7;$++)bn(M,P*2.454+($-3)*.507,3.06+$%2*.31,.208,.238,.027,k);f("pc"+P,P<0?"Play on Purple":"Play on Lavender",T,()=>s("arcade",P)),g(P*2.204,-4.231,4.14,1.96),g(P*1.97,-2.554,1.14,1.04),yn(o,P*5.023,0,-3.858,1.41)}c.push(P=>O.forEach(k=>k.rotation.z+=P*.67)),hr(o,-4.693,1.42,3.15,Xn,St/2),g(-4.693,1.42,1.024,3.15),h=[-4.693,1.42,St/2]}if(i==="lounge"){A=[1.6,1.48,.298,4.094,.217];let R=ut(M,0,2.22,.175);Qt(R,0,0,0,3.8,2.18,.105,Oe);let L=tn(994,550),O=vn(L.canvas);ne(R,0,0,.057,3.71,2.09,O),d=B=>{L.fillStyle="#110f12",L.fillRect(0,0,994,550),ws(L,B[0],306,0,688,380,1,.405);let Y=L.createLinearGradient(306,0,780,0);Y.addColorStop(0,"#110f12"),Y.addColorStop(1,"#110f1200"),L.fillStyle=Y,L.fillRect(306,0,688,390),L.fillStyle="#f62527",L.font="bold 42px Arial",L.fillText("NETFLIX",35,53),L.fillStyle="#ffdeb4",L.font="20px Arial",L.fillText("Home       Series       Movies       My List",276,44),L.font="bold 20px Arial",L.fillText("O U R    O R I G I N A L",35,160),L.font="italic bold 74px Georgia",L.fillText("Under the Tree",30,244,506),L.fillStyle="#ffdbab",L.fillRect(35,275,125,50),L.fillStyle="#1c1212",L.font="bold 24px Arial",L.fillText("\u25B6  Play",53,308),L.fillStyle="#ffddbb",L.font="bold 24px Arial",L.fillText("Made for the two of us",35,393);for(let $=0;$<5;$++)ws(L,B[$+1],35+$*187,412,180,110,1,[.09,.37,.21,.41,.16][$]);O.map.needsUpdate=!0},d(e),f("tv","Watch Netflix",R,()=>s("tv"));let P=qn(M,0,.422,4.48,.804,.705);Q(P,0,.341,0,4.33,.49,.69,Kt);for(let B of[-1.56,-.523,.523,1.56])Q(P,B,.348,.357,.995,.406,.05,Se),Q(P,B,.395,.398,.236,.028,.05,Mt);for(let B of[-1,1]){Q(P,B*2,.95,0,.24,.49,.21,Oe);for(let Y of[.847,1.05])$t(P,B*2,Y,.1,.086,.086,.022,6442311)}g(0,-5.3,4.6,.86);let k=ut(o,-3.87,0,-5.32);g(-3.88,-5,2.55,1),Q(k,0,.77,0,2.32,1.54,.5,6633517),Q(k,0,.664,.255,1.74,1.192,.05,Oe),Q(k,0,.097,.16,2.48,.188,.94,Kt),Q(k,0,1.55,0,2.63,.163,.78,Kt),Q(k,0,1.47,0,2.54,.038,.76,Mt);for(let B of[-1,1])Q(k,B*1.01,.83,.249,.26,1.24,.17,Se),Et(k,B*.86,1.81,.04,.085,.37,15773282),$t(k,B*.86,2.04,.04,.032,.095,.032,Yi);for(let B=0;B<4;B++)Et(k,0,.244+B*.06,.44,.067,1.23,Kt).rotation.z=1.58+(B-2)*.12;let v=ut(k,0,.325,.386);for(let B=0;B<17;B++){let Y=.12+.201*(.5+.5*Math.cos(B*11));$t(v,(B-8)*.078,Y*.78,Math.sin(B)*.058,.09,Y,.076,B%2?In:Ve(16278563)).rotation.z=.3*Math.cos(B)}ne(v,0,.233,.14,2.73,2.4,cn),f("fire",()=>t.fireOff?"Light fireplace":"Put out fire",k,()=>t.fireOff=!t.fireOff),c.push((B,Y)=>{v.visible=!t.fireOff,v.scale.y=1+.126*Math.sin(9*Y)+.106*Math.sin(4*Y)});let T=tn(320,400),U=vn(T.canvas),Z=d;d=B=>{Z(B),ws(T,B[0],0,0,320,400,1,.38),U.map.needsUpdate=!0},d(e),Q(M,-3.88,2.65,.115,1.448,1.712,.129,Mt),f("photo","Look at our photo",ne(M,-3.88,2.65,.189,1.345,1.614,U),()=>s("photo")),x(M,3.7,2.415,2.52,2.59),t.christmas=christmas(o,{...lifeTools,Qt,Je,glow:cn,Geo:ln,Attr:Cn,Mesh:gn,Mat:ys,Color:jt,action:f,block:g,ticks:c,save:ha,load:fr,chime:Ln,visit:()=>eh("christmas"),launch:playMoment,exit:$r}),N(w,-3.55,"museum"),N(w,3.4,"kitchen"),N(D,0,"garden"),Ei(o,0,-2,6.11,4.41);let H=hr(o,-.31,.068,3.42,Mn,St);g(-.31,.068,3.42,1.02),h=[-.31,-.04,St],f("sofa","Sit on sofa",H,()=>s("sit")),hr(o,-3.474,-2.012,2.41,He,St/2),g(-3.474,-2.012,1.02,2.45);let lt=qn(o,-.331,-2.25,2.32,1.11,.482);g(-.331,-2.25,2.32,1.11);for(let B of[-1,1])kr(lt,B*.61,.482,-.016,B<0?3435120:He);Q(lt,0,.527,0,.513,.083,.71,Xn),Je(lt,"For you",0,.528,.357,.43,.075),f("letter","Read a little note",lt,()=>s("note")),qn(o,2.3,.11,.826,.8,.61),Zi(o,2.3,.61,.11,1.4),g(2.3,.11,.82,.8),yn(o,-4.36,0,3.8,1.65),buildBirthdayCorner({ut,Q,Qt,wt:Et,Kt:$t,Ye:Ve,MeshBasicMaterial:ys,Je,Mesh:gn,PlaneGeometry:sr,CanvasTexture:Xo},o,t,fn_tick=>c.push(fn_tick),f,(bx,bz,bw,bd)=>g(bx,bz,bw,bd),__bdayCtrl)}if(i==="study"){A=[.836,.784,.198,3.85,.148],Ei(o,0,-1.33,5.215,6.05,"#453158");let R=ut(M,0,0,.094);Q(R,0,1.575,.052,3.17,3.15,.101,Oe),ne(R,0,1.541,.111,2.77,3.01,aa()),Je(R,"Lantern library",0,1.77,.165,2.17,.43);for(let T of[-1,1])Q(R,T*1.473,1.53,.143,.036,3.01,.033,In);let L=ut(M,0,0,.49),O=la(L,0,0,3.32,3.087,6,!0),P=ut(O,0,1.354,.377);Q(P,0,0,0,.274,.442,.282,14292005),Je(P,"\u2665",0,0,.146,.264,.433,"#bb1125"),ne(P,0,0,.152,.699,.778,cn),f("pull",()=>t.unlock?"Enter the passage":"Pull the red book",P,()=>{if(t.unlock){n("castle");return}t.unlock=!0,s("secret")}),f("gift","Our first gift",Px(O),()=>s("gift")),f("books","Browse books",O,()=>s("books","Favourites")),f("passage","Walk through the passage",R,()=>{t.unlock&&n("castle")},!0);let k=t.unlock?1:0;t.ready=!!k,c.push(T=>{t.unlock&&(k=Math.min(1,k+T*.115)),P.position.z=.377+.88*Math.min(1,k*4),P.rotation.x=-.381*Math.min(1,k*4),P.visible=k<.32;let U=Math.min(1,Math.max(0,(k-.28)/.72));L.position.x=3.37*U*U*(3-2*U),k===1&&L.userData.moving&&(t.ready=!0,r("The passage is open. Step inside."),L.userData.moving=!1),k>0&&k<1&&(L.userData.moving=!0)});for(let T of[-1,1]){let U=la(M,T*3.55,0,3.56,3.22,6);f("books"+T,T<0?"Browse romance":"Browse manhwa",U,()=>s("books",T<0?"Romance":"Manhwa"))}g(0,-5.48,11.8,1.02),F=T=>{T&&t.unlock&&k===1&&Math.abs(T.x)<1.31&&T.z<-4.31&&n("castle")},x(w,-1.64,2.4,3.12,2.21),N(z,1.95,"bedroom"),hr(o,-3.807,-1.283,2.79,Xn,St/2),g(-3.807,-1.283,1.02,2.79),h=[-3.807,-1.283,St/2];let v=qn(o,3.54,-1.612,2.69,1.27,.854);Zi(v,.87,.854,-.16),kr(v,-.938,.854,0);for(let T of[-1,1])Q(v,.247*T,.917,0,.49,.116,.66,12618064).rotation.z=.152*T;Bc(o,3.54,-.517,St),g(3.54,-1.35,2.684,2.11),f("diary","Read the dedication",v,()=>s("note")),yn(o,-4.5,0,2.29,1.66)}if(_){A=[.926,7.87,.056,5.764,-.094];for(let v of[-1,1]){let T=v<0?w:z;for(let U=-2;U<=2;U++){let Z=ut(T,U*6,0,0);for(let H=0;H<3;H++){let lt=la(Z,0,.06+H*4.12,5.69,3.99,8);if(H===0){let B=["Romance","Manhwa","Danmei","After dark","Favourites"][(U+2+(v>0?2:0))%5];Je(lt,B,0,1.61,.448,2,.4),f("shelf"+v+U,B,lt,()=>s("books",B))}else{Q(Z,0,H*4.12,1.06,6,.22,2.15,Kt),Q(Z,0,H*4.12,2.14,6,.087,.06,Mt),Q(Z,0,H*4.12+.87,2.078,6,.077,.1,Mt);for(let B=-9;B<10;B++)Q(Z,B*.306,H*4.12+.47,2.071,.029,.81,.04,Se)}}for(let H of[-1,1]){Et(Z,H*2.929,6.3,2.05,.222,12.6,Se);for(let lt of[.2,4,8,11.6])Et(Z,H*2.929,lt,2.05,.332,.26,Mt)}bn(Z,0,8.1,2.069,2.93,.19,Kt,St),bn(Z,0,8.1,2.108,2.73,.063,In,St),qi(Z,0,4.02,2.23,5.76,17,.66)}for(let U=0;U<3;U++)for(let Z of[-1,1])la(v<0?M:D,Z*6.195,.096+4.11*U,6.06,4,8)}ne(M,0,6,.115,6.31,12,aa());for(let v of[-3,-1.51,0,1.51,3])Q(M,v,6,.16,.093,12,.1,Mt);for(let v of[2.92,2.77,1.29,.84])bn(M,0,8.23,.22,v,.064,Mt);for(let v=0;v<12;v++){let T=ut(M,0,8.23,.212);T.rotation.z=St*v/6,Q(T,0,1.8,0,.046,2.06,.048,Mt)}for(let v of[-12,-3,6]){let T=ut(o,0,8,v);Et(T,0,2.25,0,.059,4.5,Mt);for(let U of[1.8,1.1]){let Z=U*1.4-2.7;bn(T,0,Z,0,U,.073,Mt).rotation.x=St/2;for(let H=0;H<12;H++){let lt=Ge(T,0,Z,0,H*St/6);Et(lt,U,.19,0,.058,.38,In),$t(lt,U,.45,0,.049,.137,.049,Yi),ne(lt,U,.41,.06,.85,.91,cn),H%3===0&&(Et(lt,U*.5,.59,0,.033,Math.hypot(U,1.24),Mt).rotation.z=Math.atan2(U,1.24))}}}Ei(o,0,0,5.4,28,"#812337");for(let v of[-1,1]){for(let U of[4,-5]){let Z=qn(o,v*4.6,U,1.8,4.6,.84);for(let H of[-1.54,0,1.54])Bc(o,v*5.87,U+H,-v*St/2),Zi(Z,0,.84,H,.86),Q(Z,.48,.888,H,.43,.09,.61,H?He:Xn);f("desk"+v+U,"Read at the desk",Z,()=>s("books","Favourites")),g(v*5.07,U,3.11,4.6)}for(let U=-2;U<=3;U++)g(v*7.42,U*6-3,.55,.55);g(v*9,0,.96,31);let T=ut(o,v*6.12,0,v*8.82);T.rotation.z=-v*.21,T.rotation.y=St/2;for(let U of[-.39,.39])Q(T,U,2.25,0,.087,4.5,.086,Se);for(let U=1;U<=12;U++)Q(T,0,U*.35,0,.84,.056,.136,Mt)}let R=ut(o,0,0,-11.36);Et(R,0,.146,0,2.61,.29,Kt),Et(R,0,.3,0,2.54,.055,Mt),Et(R,0,.584,0,1.76,.55,Kt),Et(R,0,.893,0,1.83,.086,Mt),Et(R,0,2.304,0,.046,3,Mt),Et(R,0,3.58,0,2.39,.88,12918835,.13),Et(R,0,3.16,0,2.402,.039,In,2.29);for(let v=0;v<24;v++){let T=Ge(R,0,3.159,0,St*v/12);Et(T,1.18,.423,0,.016,2.55,Mt).rotation.z=1.223,Et(T,2.328,-.158,0,.013,.337,Mt),$t(T,2.328,-.365,0,.043,.133,.043,14432052)}for(let v=0;v<8;v++){let T=ut(R,(v-3.5)*.29,1.36,.916);Q(T,0,0,0,.269,.825,.536,v%2?11345973:2703437),Je(T,""+(v+1),0,0,.271,.215,.6,"#6d1c24")}Je(R,"Heaven Official\u2019s Blessing",0,.79,1.804,3.08,.46,"#641122");let L=[];for(let v=0;v<100;v++)L.push(new V(2.18*Math.sin(v*.139),1.09+v*.018,2.18*Math.cos(v*.139)));de(R,new wi(new ii(L),120,.014,6),Ve(16725054));let O=[],P=[];for(let v=0;v<24;v++){let T=ut(R),U=[];for(let Z of[-1,1]){let H=ut(T);U.push(H),$t(H,Z*.096,0,0,.114,.019,.087,Ve(11912943)),$t(H,Z*.047,0,.087,.065,.021,.055,Ve(10259658))}O.push([T,...U])}for(let v=0;v<60;v++){let T=ut(o,(v%2?1:-1)*(2.43+Math.random()*4.07),3.5+Math.random()*7.39,Math.random()*25-14);Et(T,0,0,0,.235,.53,v%4?In:Ve(16742462),.269),Et(T,0,-.261,0,.24,.044,Kt),ne(T,0,0,.269,1.72,1.76,cn),P.push([T,T.position.y])}let k=0;c.push((v,T)=>{O.forEach(([U,Z,H],lt)=>{let B=2.39+Math.sin(lt*4)*.46,Y=T*.36+lt*2.4;U.position.set(Math.sin(Y)*B,1.99+Math.cos(lt*21+T)*.8,Math.cos(Y)*B),U.rotation.y=Y,Z.rotation.z=-.36+.77*Math.sin(T*8+lt),H.rotation.z=-Z.rotation.z}),k+=((t.wish?3:0)-k)*v*.15,P.forEach(([U,Z],H)=>{U.position.y=Z+Math.sin(T+H)*.22+k})}),f("blessing","Under the red umbrella",R,()=>s("blessing")),g(0,-11.36,4.76,4.76)}if(i==="kitchen"){A=[-1.545,1.628,-.353,3.99,.223];let R=ut(o,-4.12,0,-5.29);Qt(R,0,1.36,0,1.83,2.72,.85,Mn),Q(R,0,1.36,.43,1.69,2.52,.04,hn);for(let H of[-1,1])Q(R,H*.854,1.36,.669,.103,2.6,.546,Mn),Q(R,H*.78,1.36,.461,.021,2.41,.024,Yi);for(let H=0;H<6;H++)Q(R,0,.131+.488*H,.668,1.69,.052,.543,Mn);for(let H=0;H<5;H++)for(let lt=0;lt<7;lt++){const start=R.children.length;let B=.663,Y=.217*(lt-3),$=.164+H*.488,it=[He,15306529,7709519,hn,13053222,14519849,3771472][lt];if((H===1||H===4)&&(Et(R,Y,$+.159,B,.086,.31,it),Et(R,Y,$+.067,B,.088,.047,Mt),Et(R,Y,$+.318,B,.081,.017,13347984),H===1?Et(R,Y,$+.361,B,.044,.084,it):Je(R,["Cola","Mango","Lime","Iced","Cola","OJ","Fizz"][lt],Y,$+.186,B+.091,.143,.077)),H===3&&lt%2===0)for(let st=0;st<4;st++)Q(R,Y,$+.032+st*.067,B,.345,.061,.312,st%2?6562872:Kt),Q(R,Y,$+.032+st*.067,B+.157,.116,.06,.005,Mt);if(H===2&&[0,3,6].includes(lt)){Y*=.82,Et(R,Y,$+.129,B,.214,.222,lt===3?6564385:14652004);for(let st of[0,1,2])Et(R,Y,$+.061+st*.092,B,.216,.034,lt===3?11953459:14308210);for(let st=0;st<6;st++)$t(R,Y+.136*Math.cos(st),$+.274,B+.137*Math.sin(st),.041,.046,.041,15348544)}if(H===0)for(let st=0;st<3;st++)$t(R,Y+.046*Math.cos(st*3),$+.097+st*.082,B+.043*Math.sin(st),.097,.104,.086,[Xn,14766911,16751144][lt%3]);pantry.shelf(R,start,H,lt,Y,$+.1,B)}let L=ut(R,-.911,0,.955);Qt(L,.911,1.354,0,1.817,2.7,.14,Mn),Q(L,1.65,1.44,.122,.067,.952,.095,Mt),Q(L,.91,1.989,.075,1.798,.023,.02,Kt),f("magnet","BTS record player",magnet.mount(L),()=>s("magnet")),f("fridge",()=>t.fridge?"Close fridge":"Open fridge",L,()=>t.fridge=!t.fridge),f("snack","Pick a treat",R,()=>{t.fridge=!0,s("snack")}),c.push(H=>L.rotation.y+=((t.fridge?-1.77:0)-L.rotation.y)*H),g(-4.12,-4.848,1.96,1.456),x(M,1.443,2.275,2.987,2.081);let O=ut(o,0,0,-5.192);Q(O,1.01,.57,0,7.82,1.14,1.067,Kt),Q(O,1.01,1.126,0,8,.121,1.209,Se);for(let H=0;H<8;H++){let lt=-2.368+H*.964;for(let B of[!1,!0]){if(B&&H>=3&&H<=5)continue;let Y=B?2.718:.575;Q(O,lt,Y,B?-.289:.54,.939,.981,B?.53:.081,Mn),Q(O,lt,Y,B?-.012:.59,.799,.837,.036,2115908),Q(O,lt,Y+(B?-.28:.304),B?.015:.627,.274,.041,.06,Mt)}}g(.98,-5.196,7.97,1.15),Q(O,-1.298,1.199,0,2.037,.037,.955,Oe);for(let H of[-1.748,-.868])for(let lt of[-.229,.23])bn(O,H,1.231,lt,.179,.026,9075059).rotation.x=St/2;Et(O,-1.781,1.425,.07,.277,.36,He),Et(O,-1.781,1.628,.07,.29,.05,Mt),Et(O,-1.781,1.685,.07,.066,.066,Oe);for(let H of[-1,1])Q(O,-1.781+H*.314,1.48,.07,.18,.063,.098,Oe);let P=ut(O,-1.78,1.69,.07);for(let H=0;H<6;H++)$t(P,0,0,0,.039,.048,.044,14262635);c.push((H,lt)=>{P.visible=!!t.tea,P.children.forEach((B,Y)=>{let $=(Y/6+lt*.53)%1;B.position.set(.144*Math.sin(lt*3+Y),$*.72,.15),B.scale.setScalar(.055*(1-$))})}),(()=>{const station=chaiStation(O,t,pantry,{ut,Et,bn,Ve,ball:$t});c.push((dt,time)=>station.tick(time));f("tea",station.label,O,station.brew)})(),Q(O,1.34,1.199,0,1.568,.041,.74,6382169),Q(O,1.34,1.226,0,1.449,.032,.62,hn),bn(O,1.34,1.369,-.294,.19,.039,Mt),Et(O,1.154,1.31,-.296,.038,.216,Mt);for(let H=0;H<3;H++)Et(O,3.15+H*.316,1.412,-.227,.123,.419,H%2?He:Se),Et(O,3.15+H*.316,1.627,-.227,.125,.043,Mt);yn(O,4.421,1.19,0,.651);
const meals=kitchenMeals(O,{ut,Q,Qt,ne,vn,Et,bn,ball:$t,action:f,focus:eh,pantry,chime:Ln,notify:Kn});
t.meals=meals;c.push(meals.tick);
let k=qn(o,1.181,-.71,3.65,1.688,.853);for(let H of[-1,1])for(let lt of[-1.07,0,1.07]){Bc(k,lt,1.275*H,H===1?St:0,H===1?He:Mn),Et(k,lt,.874,.541*H,.247,.04,3957604),Et(k,lt,.907,.541*H,.194,.036,11433008),kr(k,lt+.319,.859,.391*H,hn);for(let B=0;B<3;B++)$t(k,lt+.072*Math.cos(B*2),.947,.541*H+.066*Math.sin(B*2),.074,.046,.076,[13918769,9923883,6392138][B])}let v=ut(k,-.53,.87,.14);Et(v,0,0,0,.216,.03,Mt);let T=ut(v),U=ut(v);Et(T,0,.106,0,.161,.17,He),Et(T,0,.203,0,.163,.045,15836268);for(let H=0;H<4;H++)$t(T,.096*Math.sin(H*1.57),.248,.096*Math.cos(H*1.57),.041,.046,.042,15809350);kr(U,0,.023,0,Xn),c.push(()=>{v.visible=!!t.snack,U.visible=/soda|cola|fizz|juice|coffee/i.test(t.snack),T.visible=!U.visible});let Z=ut(k,0,.534,0);Z.scale.set(.602,1,.602),ra(Z,0,0),g(1.181,-.71,3.76,3.115),Ei(o,1.181,-.71,4.54,3.57,"#345150"),f("dinner","Dinner for two",k,()=>s("dinner")),N(z,1,"garden");for(let H of[-1,1])Hu(o,1.181+H,2.73,-.71);yn(o,-4.4,0,2,1.377)}if(i==="bedroom"){A=[1.322,1.764,.247,3.7,.212];let R=ut(o,0,0,-3.474);t.tv=bedroomTV(o,{ut,Qt,ne,vn});Ei(o,0,-2.512,6.03,5.43,"#4f2a43"),Qt(R,0,.35,0,3.841,.55,4.304,Kt),Qt(R,0,1.18,-2.062,4.023,2.22,.29,Kt);for(let T=-3;T<=3;T++)Qt(R,T*.521,1.379,-1.931,.497,1.431,.196,He,.085);Qt(R,0,.735,0,3.667,.444,4.177,6960201,.167),Qt(R,0,.866,.643,3.793,.468,3.134,2576460,.17);for(let T of[-1,1]){Qt(R,.858*T,1.14,-1.35,1.525,.356,.888,T>0?10241368:11627329,.145).rotation.x=.33,Qt(R,.616*T,1.284,-.957,.914,.306,.595,Xn,.13).rotation.x=.42;let U=qn(R,T*2.643,-1.501,1.07,.86,.784);Zi(U,0,.784,-.12),Q(U,0,.436,0,.982,.452,.74,Kt),$t(U,0,.492,.383,.055,.055,.055,Mt),g(T*2.643,-4.92,1.07,.86)}let L=ut(R);Qt(L,0,.986,.56,3.81,.239,2.72,3694683,.11);Qt(L,0,1.109,-.71,3.82,.092,.17,10437423,.04);for(let T=-9;T<=9;T++)Qt(L,T*.196,1.108,.567,.175,.03,2.71,3694683,.014);Qt(L,0,1.127,1.557,3.888,.12,.961,10437423);for(let T of[-1,1])Q(L,0,1.194,1.557+T*.381,3.843,.016,.029,Mt);g(0,-3.471,3.979,4.341),c.push((T,U)=>{L.position.y+=((t.sleep?.524:0)-L.position.y)*T,L.position.z+=((t.sleep?.338:0)-L.position.z)*T}),f("bed","Get cozy",R,()=>s("sleep"));let O=ut(M,0,3.031,.104);bn(O,0,0,0,.474,.02,Mt),$t(O,0,0,0,.323,.323,.04,In),$t(O,.128,.053,.041,.265,.265,.02,5120820),ne(O,0,0,.06,1.667,1.667,cn),x(M,-4.109,2.35,2.29,2.48),N(z,1.35,"bath");let P=ut(M,4.265,0,.49);Q(P,0,1.55,0,2.113,3.111,.83,Kt);let k=[];Q(P,0,1.55,.431,2,2.94,.032,Oe),Q(P,0,2.776,.498,2,.049,.058,Mt);for(let T=-3;T<=3;T++){let U=ut(P,T*.253,2.732,.542),Z=[He,Mn,hn,Xn,Se,2368824,12878920][T+3];bn(U,0,-.037,0,.084,.014,Mt),Qt(U,0,-.847,0,.208,1.365,.202,Z),Q(U,0,-.469,.109,.207,.034,.022,Mt)}for(let T=0;T<3;T++)Qt(P,0,.279+.174*T,.56,1.46,.158,.299,[Mn,He,hn][T]);for(let T of[-1,1]){let U=ut(P,1.016*T,0,.691);k.push([U,T]),Q(U,-.5*T,1.577,0,.992,2.967,.106,Kt),Q(U,-.5*T,1.577,.066,.836,2.78,.064,7354410),Q(U,-.811*T,1.498,.137,.051,.49,.091,Mt)}f("closet",()=>t.closet?"Close wardrobe":"Open wardrobe",P,()=>t.closet=!t.closet),f("wardrobe","Change clothes",P,()=>s("wardrobe","her")),(()=>{let mf=Ge(o,5.28,0,-1.85,-St/2);Qt(mf,0,1.42,-.06,1.72,2.76,.09,Kt);Qt(mf,0,1.42,-.02,1.6,2.64,.05,Mt);Q(mf,0,.08,.04,1.9,.16,.38,Kt);window.__OUR_HOUSE_MIRRORS__?.addMirror(mf,{width:1.48,height:2.52,circle:false,x:0,y:1.42,z:.022,res:512});f("dressmirror","Try on outfits",mf,()=>s("wardrobe","her"));g(5.28,-1.85,1.75,.55);})(),c.push(T=>{for(let[U,Z]of k)U.rotation.y+=((t.closet?1.46*Z:0)-U.rotation.y)*T}),g(4.26,-5.31,2.113,1.033);let v=qn(o,-3.9,-1.838,1.913,.94,.89);Zi(v,.537,.89,0),Q(v,-.256,.96,0,.56,.144,.419,He),g(-3.9,-1.838,1.92,1),f("note","Open the keepsake box",v,()=>s("note")),yn(o,4.295,0,2.22,1.621)}if(m){let R=i==="bath",L=R?3.553:1.765,O=-C/2+.52;x(M,R?-1.481:-1.345,2.485,R?3.717:2.412,R?2.245:1.747);let P=ut(o,L,0,O);Qt(P,0,.518,0,2.072,.986,.833,Mn),Q(P,0,.987,0,2.143,.124,.937,Se),Et(P,0,1.147,0,.266,.223,10253156,.439),Et(P,0,1.261,0,.391,.009,hn),Q(P,0,1.306,-.313,.069,.584,.081,Mt),Q(P,0,1.559,-.199,.503*.14,.075,.279,Mt),window.__OUR_HOUSE_MIRRORS__?.addMirror(P,{width:1.52,height:1.52,circle:true,x:0,y:2.395,z:-.205,res:512}),bn(P,0,2.395,-.212,.775,.037,In),f("mirror","Look in mirror / Outfits",P,()=>s("wardrobe","her"));for(let v of[-1,1])Et(P,v*.713,1.231,0,.092,.338,v<0?He:hn),Et(P,v*.713,1.435,0,.041,.067,Mt);g(L,O,2.173,1);let k=ut(z,-1.789,1.76,.243);Q(k,0,0,0,1.79,.05,.05,Mt);for(let v of[-1,1])Qt(k,v*.409,-.447,0,.727,1.033,.139,v>0?He:Mn),Q(k,v*.409,-.791,.075,.708,.041,.015,Mt);if(R){let v=ut(o,-1.422,0,-3.216);for(let H of[-1,1])for(let lt of[-1,1])$t(v,H*1.471,.136,lt*.586,.127,.149,.126,Mt);Qt(v,0,.244,0,3.903,.226,1.77,hn,.106);for(let H of[-1,1])Qt(v,H*1.901,.618,0,.302,.943,2.05,3697002,.151),Qt(v,0,.618,H*.911,3.844,.891,.282,3697002,.139),Qt(v,H*1.901,1.061,0,.322,.09,2.061,Mt),Qt(v,0,1.061,H*.911,3.869,.083,.291,Mt);let T=ut(v,0,.361,0);Q(T,0,0,0,3.6,.048,1.65,4433326);for(let H=0;H<49;H++)$t(T,(Math.random()-.5)*3.41,.044,(Math.random()-.5)*1.543,.063,.041,.068,H%3?7587259:14644359);let U=ut(v,-1.894,1.125,0);Et(U,0,.239,0,.058,.576,Mt),Q(U,.207,.51,0,.503,.1,.092,Mt);let Z=Et(U,.419,0,0,.037,1,8112582);c.push((H,lt)=>{let B=t.bath?.963:.316;T.position.y+=(B-T.position.y)*H*.16,T.visible=T.position.y>.361,Z.visible=!!t.bath&&T.position.y<.946,Z.scale.y=1.632-T.position.y,Z.position.y=.51-Z.scale.y/2,T.rotation.z=.003*Math.cos(lt*3)}),f("water",()=>t.bath?"Drain tub":"Fill bathtub",v,()=>t.bath=!t.bath),f("bathtogether",()=>t.bathing?"Step out of bath":"Take a bath together",v,()=>{t.bathing=!t.bathing;if(t.bathing){t.bath=!0;t.shower=!1;window.__OUR_HOUSE_BATH__?.("bath");}else{window.__OUR_HOUSE_BATH__?.("");}}),g(-1.422,-3.216,4.063,2.071),(()=>{let sh=buildRainShower({ut,Q,Qt,wt:Et,Kt:$t,Ye:Ve,MeshBasicMaterial:ys},o,t,fn_tick=>c.push(fn_tick),(k,lbl,mesh,fn)=>f(k,lbl,mesh,()=>{fn();if(k==="shower")window.__OUR_HOUSE_BATH__?.(t.shower?"shower":"");else if(k==="bathrobes"){Ln([69,74,79]);es(window.__OUR_HOUSE_HER__?.getOutfit()==="bathrobe"?"So warm and cozy ♡":"Back to our outfits");}}),(bx,bz,bw,bd)=>g(bx,bz,bw,bd));})(),yn(o,-4.436,0,-4.232,1.383),Ei(o,-1.323,-.847,3.635,1.436,"#273d47"),N(w,1.63,"bedroom"),N(z,2.1,"wc")}else{A=[.455,.774,.136,2.98,.26];let v=Ge(o,-2.45,0,-1.772,St/2),T=5665909;v.scale.setScalar(.76);Qt(v,0,.877,-.541,.932,1.14,.439,T),Qt(v,0,1.451,-.54,.964,.086,.453,hn),Et(v,0,1.501,-.476,.071,.042,Mt),Et(v,0,.28,0,.344,.547,T,.254),$t(v,0,.474,.152,.477,.315,.603,T),$t(v,0,.699,.152,.394,.049,.511,Oe);let U=bn(v,0,.706,.151,.416,.071,hn);U.rotation.x=St/2,U.scale.y=1.197;let Z=ut(v,0,.776,-.365);$t(Z,0,0,.514,.457,.062,.524,Mn),c.push(H=>Z.rotation.x+=((t.lid?-1.56:0)-Z.rotation.x)*H),f("lid",()=>t.lid?"Close lid":"Lift lid",v,()=>t.lid=!t.lid),f("useToilet",()=>t.using?"Stand up":"Use toilet",v,()=>window.__OUR_HOUSE_TOILET__?.()),g(-2.45,-1.772,1.15,.8),Ei(o,-1.073,-1.772,1.018,1.321,"#3d4959"),N(w,.166,"bedroom"),N(z,.056,"bath"),yn(o,2.181,0,-1.392,1.056)}}if(y){A=[-.46,1.08,St-.035,5.86,.008];const valleyTick=buildValley({root:o,house:M,group:ut,box:Q,plane:ne,flat:Ve,paint:vn,Geo:ln,Attr:Cn,Mesh:gn,Mat:ys,Color:jt,ball:$t,lit:Cx,notify:Kn,hemi:Qo,bulb:Yi,glow:cn,shadow:Ti,block:g,action:f,sit:()=>s("sit"),sitArbor:()=>sitGarden(true),strings:qi});o.userData.horses.forEach((animal,index)=>{
 animal.userData.action={key:"ride",fn:()=>{
  preferredHorse=index;
  playMoment("ride");
  preferredHorse=0;
 }};
});c.push((dt,time)=>valleyTick(time));h=[-2.986,-1.881,.2];N(M,-3.48,"lounge"),N(M,3.48,"kitchen");let R=ut(M,.636,2.136,.251);Q(R,0,0,0,2.521,2.064,.156,Kt),Q(R,0,0,.107,2.332,1.88,.102,9592902);for(let O of[-1,0,1])Q(R,O*1.138,0,.22,.093,1.931,.079,Kt);Q(R,0,0,.221,2.361,.068,.089,Kt),Q(R,0,-1.056,.121,2.792,.13,.521,Se),Je(R,"Little window",0,-1.297,.138,1.59,.342),f("peek","Peek as Aryan",R,()=>s("peek"));let lad=ut(M,.636,0,.92);lad.rotation.x=-.22;for(let lx of[-.34,.34])Q(lad,lx,1.18,0,.078,2.38,.078,Kt);for(let lr=0;lr<7;lr++)Q(lad,0,.28+lr*.31,0,.72,.054,.058,Se);window.__PEEK_LADDER__=lad;}decorate(i,o,f,{...lifeTools,read:(...args)=>readLetter(...args,ha,fr)});return{root:o,blocks:l,w:p/2,d:C/2,spawn:A,actions:a,doors:u,seat:h,redraw:d,tick(R,L,O){for(let P of c)P(Math.min(1,R*5.3),L);O&&F(O)}}}var Pn=20.6,ri=4.38,si=Pn-11.8;function Vr(i){let t=Math.abs(i)-5.9,e=Math.min(24,Math.max(0,(t-.3-Math.min(1,Math.max(0,t-3.9)))/.3)),n=Math.floor(e),s=e-n;return Math.sign(i)*ri*(n+s*s*(3-2*s))/24}function Wu(i){let t=new on,e=1.94,n=i>0?9183798:5650028,s=Ge(t,i*5.9,-4.38,0,i===1?0:St),r=ut(s,0,4.38,0),o=Ge(s,si/2,-.2,-e),a=Ji(800,960,(c,u,h)=>{Es(c,u,h,[[0,"#23141e"],[.48,"#54302a"],[1,"#281820"]]);for(let d=0;d<10;d++)c.fillStyle="#150e1566",c.fillRect(d*80,0,3,h);for(let d=1;d<=3;d++)Re(c,200*d,568-i*d*96,172,213,"#ffab538c","#ff861100");Ts(c,9)});for(let c of[-1,1]){let u=Ge(s,si/2,0,c*e,c<0?0:St);ne(u,0,6,0,si,15,a);for(let h=1;h<=3;h++)Br(u,c*(si/2-h*2.2),6.45+i*1.095*h);for(let h=0;h<=4;h++)Q(u,c*(si/2-h*2.2),5,.055,.105,12,.106,Kt)}ne(s,si/2,i===1?13.14:8.76,0,si,3.9,Ve(2167829)).rotation.x=St/2;function l(c,u,h){Q(r,c,h-.153,0,u,.252,3.86,Kt),Q(r,c,h-.032,0,u+.008,.064,3.85,Se),Q(r,c,h+.002,0,u,.012,1.83,n);for(let d of[-1,1])Q(r,c,h+.011,d*.84,u,.008,.033,Mt)}l(.15,.3,0),l(si-.15,.3,i*ri),l(si/2,1,i*ri/2);for(let c of[-1,1]){for(let u=0;u<2;u++){let h=.3+u*4.6,d=ut(r,h+1.8,i*(u+.5)*ri/2,c*1.44);d.rotation.z=Math.atan2(i*ri/2,3.6);for(let f of[1,.21])Q(d,f*Math.sin(d.rotation.z),f*Math.cos(d.rotation.z),0,4.23,.072,.102,f===1?Se:Mt);for(let f=0;f<=12;f++){let _=i*(12*u+f)*ri/24,y=h+f*.3;Et(r,y,_+.505,c*1.44,f%4===0?.052:.022,1.01,Mt),f%4===0&&($t(r,y,_+1.074,c*1.44,.07,.08,.07,In),ne(r,y,_+1.075,c*1.44+.08,.568,.568,cn))}}Q(r,si/2,1+i*ri/2,c*1.44,1,.082,.103,Se)}for(let c=0;c<24;c++){let u=.45+.3*c+(c>=12?1:0),h=i*(c+.5)*ri/24;l(u,.3,h);for(let d of[-1,1])Q(r,u-i*.149,h-.027,d*1.22,.018,.029,.48,In)}return t}var Lx={paper:"./audio/paper.mp3",seat:"./audio/seat.mp3",foot:"./audio/foot.mp3",step:"./audio/step.mp3"},un,ur=!0,kc={},ca=0,zc=!1;function Xu(){if(window.AudioContext){if(!un){un=new AudioContext;for(let[i,t]of Object.entries(Lx)){fetch(t).then(r=>r.arrayBuffer()).then(b=>un.decodeAudioData(b)).then(n=>kc[i]=n).catch(()=>{})}}un.state==="suspended"&&un.resume().catch(()=>{})}}window.addEventListener("pointerdown",Xu,{capture:!0});window.addEventListener("keydown",Xu,{capture:!0});function $i(i,t=1,e=1){if(!ur||!un||!kc[i])return;let n=un.createBufferSource(),s=un.createGain();n.buffer=kc[i],n.playbackRate.value=e,s.gain.value=t,n.connect(s).connect(un.destination),n.start()}function qu(i,t){if(t<.05){ca=0;return}ca-=i*t,ca<=0&&(zc=!zc,$i(zc?"step":"foot",.28,.94+Math.random()*.14),ca=uf() ? 0.30 : 0.65)}function Ln(i){!ur||!un||i.forEach((t,e)=>{let n=un.createGain(),s=un.createOscillator(),r=un.currentTime+e*.115;s.frequency.value=440*Math.pow(2,(t-69)/12),n.gain.setValueAtTime(0,r),n.gain.linearRampToValueAtTime(.044,r+.015),n.gain.exponentialRampToValueAtTime(1e-4,r+1.25),s.connect(n).connect(un.destination),s.start(r),s.stop(r+1.29)})}function Yu(){return ur=!ur,ur&&Ln([72,76]),ur}var Zu=i=>document.getElementById(i),Bt=(i,t,e="",n="")=>{let s=document.createElement(t);return s.textContent=e,s.className=n,i.append(s),s};function Te(i,t,e,n=""){let s=Bt(i,"button",t,n);return s.onclick=e,s}var oi={Danmei:["Heaven Official\u2019s Blessing","Grandmaster of Demonic Cultivation","The Scum Villain\u2019s Self-Saving System","The Husky and His White Cat Shizun","Thousand Autumns","Stars of Chaos","Remnants of Filth","The Disabled Tyrant\u2019s Beloved Pet Fish"],Romance:["Twisted Love","The Love Hypothesis","The Hating Game","Book Lovers","Beach Read","The Spanish Love Deception","Love, Theoretically","Better Than the Movies","A Court of Mist and Fury","Fourth Wing"],Manhwa:["Under the Oak Tree","Finding Camellia","What\u2019s Wrong with Secretary Kim?","Disobey the Duke if You Dare","The Remarried Empress","Villains Are Destined to Die","A Business Proposal","Semantic Error","Positively Yours","The Reason Why Raeliana Ended Up at the Duke\u2019s Mansion"],"After dark":["Haunting Adeline","Hunting Adeline","The Ritual","Credence","Priest","King of Wrath","Twisted Games","The Fine Print","Icebreaker","The Kiss Quotient","Neon Gods","The Deal"]};function fr(i,t=[]){try{return JSON.parse(localStorage.getItem("our-house-"+i))||t}catch{return t}}function ha(i,t){try{localStorage.setItem("our-house-"+i,JSON.stringify(t))}catch{}}var Ki=fr("reading",[oi.Danmei[0],oi.Manhwa[0]]),ji=fr("watch",[0]),Hr,As=[["Under the Tree",[0,3,1,4,2,0],"Movies","You, me, and the flowers I tucked into my coat."],["The Girl in Stripes",[2,6,5,0],"Series","Three little reasons I keep looking at you."],["Out of the Blue",[8,7,1,0],"Movies","An ordinary day, saved for later."],["The Coat Chronicles",[1,3,4,0],"Series","One coat. A handful of flowers."],["Caught Smiling",[5,2,6,0],"Movies","My favourite sound, in photographs."],["Mirror, Mirror",[7,8,3,0],"Series","The photos we take before we meet."],["Every Little Thing",[6,1,5,4,8,3,2,7,0],"Movies","A whole album, just for us."],["Our film",[0],"Movies","The film you added to our museum."]];function Ju({jump:i,run:t,active:e,current:n,openPhoto:s,focus:r,sit:o,notice:a,say:l,states:c}){let u=Zu("panel"),h=Zu("inside"),d=()=>u.close();function f(w="",N=""){return clearInterval(Hr),h.replaceChildren(),u.className=N,u.scrollTop=0,w&&Bt(h,"h2",w),u.open||u.showModal(),h}u.addEventListener("close",()=>{u.open||(clearInterval(Hr),h.replaceChildren())});function _(w,N,g){let x=Bt(h,"div","","tabs");w.forEach(A=>Te(x,A,()=>g(A),A===N?"sel":""))}function y(){f("Our house","plan");for(let[w,N]of[["First floor",["bedroom","study","bath","wc","landing","castle"]],["Ground floor",["lounge","kitchen","museum","garden"]],["Basement",["gaming"]]]){Bt(h,"h3",w);let g=Bt(h,"div","","places");for(let x of N){if(x==="castle"&&!c.study?.ready)continue;let A=Te(g,"",()=>{d(),i(x)},x===n()?"here":"");Bt(A,"span",Yn[x]),x===n()?Bt(A,"small","You\u2019re here"):x==="study"&&Bt(A,"small","Secret shelf")}}}function m(w){let N=w<0?"Purple":"Lavender";f("Star chase","arcade "+(w<0?"violet":"lavender"));let g=0,x=20,A=fr(N,0),F=!1,R=0,L=0,O=Bt(h,"p",N+" \u2022 Catch the stars in 20 seconds. Best score "+A),P=Bt(h,"div","","gridgame");function k(){T[R].textContent="",R=(R+1+Math.floor(Math.random()*11))%12,T[R].textContent="\u2726"}function v(){O.textContent=N+"  \xB7  "+g+" stars  \xB7  "+x+"s  \xB7  Best "+A}let T=Array.from({length:12},(Z,H)=>Te(P,"",()=>{!F||Date.now()>=L||H===R&&(g++,Ln([65+g%12]),k(),v())})),U=Te(h,"Start game",()=>{g=0,F=!0,x=20,L=Date.now()+2e4,U.hidden=!0,k(),v(),Hr=setInterval(()=>{x=Math.max(0,Math.ceil((L-Date.now())/1e3)),v(),x||(F=!1,clearInterval(Hr),A=Math.max(g,A),ha(N,A),T[R].textContent="",U.hidden=!1,U.textContent="Play again",O.textContent=g+" stars   \xB7   Purple best "+fr("Purple",0)+"   \xB7   Lavender best "+fr("Lavender",0),Ln([72,76,79]))},150)},"primary")}function p(){f(Yn[n()]);let w=Bt(h,"div","","places"),N=new Set;for(let g of e().actions)g.door||N.has(g.label())||(N.add(g.label()),Te(w,g.label(),()=>{d(),t(g)}));n()==="study"&&!c.study.unlock&&Bt(h,"p","One spine has a little gold heart. Try pulling it."),Te(h,"Go to another room",y,"linebutton")}function C(w="Favourites"){f("Our bookshelf","books"),_(["Favourites",...Object.keys(oi)],w,C),w==="After dark"&&Bt(h,"p","Adult romance \xB7 18+ \xB7 Includes dark themes");let N=Bt(h,"div","","bookgrid");for(let[g,x]of(oi[w]||Ki).entries()){let A=Te(N,"",()=>E(x,w));A.style.setProperty("--cover",["#8c2636","#255359","#6c3858","#8b512a","#304868"][g%5]),Bt(A,"i",["\u2662","\u263E","\u2727","\u2767"][g%4]),Bt(A,"span",x),Bt(A,"small",Ki.includes(x)?"\u2665":"\u2726")}N.children.length||Bt(h,"p","Choose a book from any shelf to save it here."),Bt(h,"p","Select a cover for a reading note and bookmark.")}function E(w,N){$i("paper"),f(w);let g=Object.keys(oi).find(F=>oi[F].includes(w));Bt(h,"p",w===oi.Danmei[0]?"Mo Xiang Tong Xiu  \xB7  Eight volumes":g),Bt(h,"blockquote",w===oi.Danmei[0]?"I know how much this story means to you. So I built you a whole library, just to give it a home.":{"After dark":"This shelf is yours. I\u2019ll make the coffee and promise not to look over your shoulder.",Romance:"Mark the part you wish would happen to us. I\u2019m taking notes.",Danmei:"Tell me which two characters you\u2019re rooting for. I\u2019ll remember their names this time.",Manhwa:"One more chapter? Move over a little. I want to see the pictures too."}[g]);let x=Bt(h,"label","Your bookmark"),A=Bt(x,"input");A.placeholder="Chapter or favourite page",A.maxLength=80,A.value=fr("page"+w,""),A.oninput=()=>ha("page"+w,A.value),Te(h,Ki.includes(w)?"Remove from favourites":"Save to favourites",()=>{Ki=Ki.includes(w)?Ki.filter(F=>F!==w):[...Ki,w],ha("reading",Ki),C(N)},"primary"),w===oi.Danmei[0]&&Te(h,"Find the red umbrella",()=>{d(),c.study?.unlock?(i("castle"),r("umbrella")):(i("study"),a("Look for a gold heart on a red spine."))},"linebutton"),Te(h,"Back to books",()=>C(N),"linebutton")}function M(w="Home",N=0){let g=e().data,x=As.map((v,T)=>T).filter(v=>v!==7||g.video);f("","cinema");let A=Bt(h,"div","NETFLIX","brand");_(["Home","Series","Movies","My List"],w,v=>M(v,x.find(T=>v==="My List"?ji.includes(T):As[T][2]===v)??0));let F=Bt(h,"div","","feature"),R=As[N],L=Bt(F,"img");L.src=g.pics[R[1][0]];let O=Bt(F,"div");Bt(O,"small","OUR ORIGINAL   /   "+R[2].toUpperCase()),Bt(O,"h2",R[0]),Bt(O,"p",R[3]);let P=Bt(O,"div","","row");Te(P,"\u25B6  Play",()=>z(N,0,w),"play"),Te(P,ji.includes(N)?"\u2713 My List":"+ My List",()=>{ji=ji.includes(N)?ji.filter(v=>v!==N):[...ji,N],ha("watch",ji),M(w,N)});let k=w==="Home"?["Made for you","Series","Movies"]:[w];for(let v of k){Bt(h,"h3",v);let T=Bt(h,"div","","rail");for(let U of x.filter(Z=>v==="Made for you"||(v==="My List"?ji.includes(Z):As[Z][2]===v))){let Z=Te(T,"",()=>M(w,U),U===N?"chosen":"");Bt(Z,"img").src=g.pics[As[U][1][0]],Bt(Z,"span",As[U][0])}T.children.length||Bt(T,"p","Choose + My List to save a title.")}if(R[2]==="Series"){let v=Bt(h,"div","","episodes");R[1].forEach((T,U)=>Te(v,"Episode "+(U+1)+"   \xB7   "+g.captions[T],()=>z(N,U,w)))}}function z(w,N,g){f("","cinema showing");let x=e().data,[A,F,R]=As[w];if(Te(h,"\u2039  Browse",()=>M(g,w),"browse"),w===7){let H=Bt(h,"video");H.controls=!0,H.src=x.video,H.playsInline=!0,H.play().catch(()=>{});return}let L=Bt(h,"img"),O=Bt(h,"h3"),P=Bt(h,"div","","row"),k=N,v=!0;function T(){L.src=x.pics[F[k]],O.textContent=(R==="Series"?"E"+(k+1)+"   \xB7   ":"")+x.captions[F[k]],$i("paper",.24)}function U(){if(k>=F.length-1){M(g,w);return}k++,T()}Te(P,"Previous",()=>{k=Math.max(0,k-1),T()});let Z=Te(P,"Pause",()=>{v=!v,Z.textContent=v?"Pause":"Play"});Te(P,"Next",U),T(),Hr=setInterval(()=>{v&&U()},4300)}function D(w,N){if(w==="arcade")return m(N);if(w==="map")return y();if(w==="explore")return p();if(w==="books")return C(N);if(w==="photo")return s(0);if(w==="sit")return o();if(w==="tv")return o(!0),M();if(w==="peek"||w==="sleep"||w==="secret")return r(w);if(w==="magnet"){f("BTS record player","bts-panel");magnet.menu(h);return}if(w==="snack"){f("Midnight snacks");pantry.menu(h);return}if(w==="blessing"){f("Heaven Official\u2019s Blessing","red"),Bt(h,"blockquote","Eight volumes, a red umbrella, and one wish of my own. Someday, when you look up from your book, I\u2019ll be right there beside you."),Te(h,"See the eight volumes",()=>{d(),r("umbrella")},"linebutton"),Te(h,"Release the lanterns",()=>{d(),c.castle.wish=!0,r("wish"),Ln([64,69,72,76,81]),setTimeout(()=>c.castle.wish=!1,6400)},"primary"),Te(h,"See the book",()=>E(oi.Danmei[0],"Danmei"),"linebutton");return}if(w==="wardrobe"){f("Our wardrobe","wardrobe");closet(h,N,d,i);return}if(w==="gift"){r("gift");return}if(w==="dinner"){o(!0),a(c.kitchen.snack?"And for dessert, "+c.kitchen.snack.toLowerCase()+" \u2661":"I saved you the seat next to me.");return}let g=e().data;f("For "+g.to),Bt(h,"blockquote",g.note+`

Some days I just want to ask you if you\u2019d like some chai, then walk three steps into the kitchen and make it for you. Until we get that house, here\u2019s this one.`),Bt(h,"p","With love, "+g.from),Te(h,"Keep this close",d,"primary")}return D}function $u(i){let t=i.getContext("2d",{alpha:!1}),e=new ye,n=new Vt,s,r,o,a,l,c,u,h,d,f,_,y,m,p,C,E,M=new WeakMap,z=[],D=[],w=.06;function N(v){let T=v.image,U=M.get(v);if(U&&U.ver===v.version)return U;let Z=document.createElement("canvas");Z.width=T.width,Z.height=T.height;let H=Z.getContext("2d");H.drawImage(T,0,0);let lt={ver:v.version,w:Z.width,h:Z.height,p:H.getImageData(0,0,Z.width,Z.height).data};return M.set(v,lt),lt}function g(v){let T=1/v.d;v.x=s*.5+c*v.a*T,v.y=r*.5-u*v.b*T,v.u=v.s*T,v.v=v.t*T,v.z=T}function x(v,T,U){let Z=(w-v.d)/(T.d-v.d);return U.a=v.a+(T.a-v.a)*Z,U.b=v.b+(T.b-v.b)*Z,U.d=w,U.s=v.s+(T.s-v.s)*Z,U.t=v.t+(T.t-v.t)*Z,U.l=v.l+(T.l-v.l)*Z,g(U),U}let A={},F={};function R(v,T,U){if(v.d<w||T.d<w||U.d<w){if(v.d<w&&T.d<w&&U.d<w)return;if(v.d>=w&&T.d>=w){let H=v;v=U,U=T,T=H}else if(v.d>=w&&U.d>=w){let H=v;v=T,T=U,U=H}if(T.d>=w&&U.d>=w){L(x(v,T,A),T,U),L(A,U,x(v,U,F));return}let Z=v.d>=w?v:T.d>=w?T:U;L(Z,x(Z,Z===v?T:Z===T?U:v,A),x(Z,Z===v?U:Z===T?v:T,F));return}L(v,T,U)}function L(v,T,U){if(v.x<0&&T.x<0&&U.x<0||v.x>=s&&T.x>=s&&U.x>=s||v.y<0&&T.y<0&&U.y<0||v.y>=r&&T.y>=r&&U.y>=r)return;let Z;v.y>T.y&&(Z=v,v=T,T=Z),T.y>U.y&&(Z=T,T=U,U=Z),v.y>T.y&&(Z=v,v=T,T=Z);let H=Math.max(0,Math.ceil(v.y-.5)),lt=Math.min(r,Math.ceil(U.y-.5));if(H>=lt)return;let B=T.x-v.x,Y=U.x-v.x,$=T.y-v.y,it=U.y-v.y,st=B*it-Y*$;if(Math.abs(st)<.001)return;let bt=1/st,Ft=it*bt,oe=-$*bt,Yt=(T.z-v.z)*Ft+(U.z-v.z)*oe,se=(T.u-v.u)*Ft+(U.u-v.u)*oe,W=(T.v-v.v)*Ft+(U.v-v.v)*oe,Ue=(T.l-v.l)*Ft+(U.l-v.l)*oe,Gt=1/it,Wt=Y*Gt,Lt=$?B/$:0,ae=it!==$?(Y-B)/(it-$):0;for(;H<lt;H++){let At=H+.5,I=At-v.y,b=I*Gt,J=v.x+Wt*I,rt=At<T.y?v.x+Lt*I:T.x+ae*(At-T.y),at=Math.max(0,Math.ceil(Math.min(J,rt)-.5)),nt=Math.min(s,Math.ceil(Math.max(J,rt)-.5));if(nt<=at)continue;let Tt=at+.5-J,ft=v.z+b*(U.z-v.z)+Yt*Tt,yt=v.u+b*(U.u-v.u)+se*Tt,ee=v.v+b*(U.v-v.v)+W*Tt,ct=v.l+b*(U.l-v.l)+Ue*Tt;for(let _t=H*s+at,Ot=H*s+nt;_t<Ot;_t++,ft+=Yt,yt+=se,ee+=W,ct+=Ue){if(ft<=l[_t])continue;let Ct=_t*4;if(h){let pt=4*((yt/ft|0)+(ee/ft|0)*d);if(cutout&&h[pt+3]<cutout)continue;if(C){let Ht=h[pt+3]*p/255;a[Ct]+=h[pt]*Ht,a[Ct+1]+=h[pt+1]*Ht,a[Ct+2]+=h[pt+2]*Ht;continue}if(p<1){let Ht=1-h[pt+3]*p/255;a[Ct]*=Ht,a[Ct+1]*=Ht,a[Ct+2]*=Ht;continue}a[Ct]=h[pt],a[Ct+1]=h[pt+1],a[Ct+2]=h[pt+2]}else a[Ct]=_*ct,a[Ct+1]=y*ct*(E?.88:1),a[Ct+2]=m*ct*(E?.75:1);l[_t]=ft}}}let O=new WeakMap,cutout=0;
const vertexTints=new WeakMap();
function drawTinted(geometry,attribute,index){
  const count=index?index.length:attribute.count;
  let cache=vertexTints.get(geometry);
  if(!cache||cache.version!==attribute.version){
    const values=new Uint8ClampedArray(count),color=new jt(),colors=attribute.array;
    for(let n=0;n<count;n+=3){
      const a=3*(index?index[n]:n),b=3*(index?index[n+1]:n+1),c=3*(index?index[n+2]:n+2);
      color.setRGB((colors[a]+colors[b]+colors[c])/3,(colors[a+1]+colors[b+1]+colors[c+1])/3,(colors[a+2]+colors[b+2]+colors[c+2])/3).convertLinearToSRGB();
      values[n]=255*color.r;values[n+1]=255*color.g;values[n+2]=255*color.b;
    }
    cache={values,version:attribute.version};
    vertexTints.set(geometry,cache);
  }
  const {values}=cache;
  for(let i=0;i<count;i+=3){
    _=values[i];y=values[i+1];m=values[i+2];
    if(index)R(z[index[i]],z[index[i+1]],z[index[i+2]]);
    else R(z[i],z[i+1],z[i+2]);
  }
}
function P(v){let T=v.material;cutout=T.alphaTest*255;if(!T.visible)return;let U=v.geometry,Z=U.attributes,H=Z.position.array,lt=Z.uv?.array,B=Z.normal?.array,Y=U.index?.array;if(C=T.blending===2,E=!!T.isMeshLambertMaterial,p=T.opacity,T.map?.image){let st=N(T.map);h=st.p,d=st.w,f=st.h}else{h=null,d=f=1;let st=O.get(T);st===void 0&&(st=T.color.getHex(),O.set(T,st)),_=st>>16,y=st>>8&255,m=st&255}let $=e.multiplyMatrices(k.matrixWorldInverse,v.matrixWorld).elements,it=n.getNormalMatrix(v.matrixWorld).elements;for(let st=0,bt=0;st<H.length;st+=3,bt++){let Ft=H[st],oe=H[st+1],Yt=H[st+2],se=z[bt]||(z[bt]={});if(se.a=$[0]*Ft+$[4]*oe+$[8]*Yt+$[12],se.b=$[1]*Ft+$[5]*oe+$[9]*Yt+$[13],se.d=-($[2]*Ft+$[6]*oe+$[10]*Yt+$[14]),se.s=h?lt[bt*2]*(d-.001):0,se.t=h?(1-lt[bt*2+1])*(f-.001):0,se.l=1,E&&B){let W=B[st],Ue=B[st+1],Gt=B[st+2],Wt=it[0]*W+it[3]*Ue+it[6]*Gt,Lt=it[1]*W+it[4]*Ue+it[7]*Gt,ae=it[2]*W+it[5]*Ue+it[8]*Gt,At=1/(Math.sqrt(Wt*Wt+Lt*Lt+ae*ae)||1);se.l=.69+.09*Lt*At+.36*Math.max(0,(-.44*Wt+.8*Lt+.4*ae)*At)+.23*Math.max(0,(.5*Wt+.4*Lt-.75*ae)*At)}se.d>=w&&g(se)}if(!h&&T.vertexColors&&Z.color)return drawTinted(U,Z.color,Y);if(Y)for(let st=0;st<Y.length;st+=3)R(z[Y[st]],z[Y[st+1]],z[Y[st+2]]);else for(let st=0;st<H.length/3;st+=3)R(z[st],z[st+1],z[st+2])}let k;return{cpu:!0,setSize(v,T){let U=Math.min(1.4,Math.sqrt(215e4/(v*T)));s=i.width=Math.round(v*U),r=i.height=Math.round(T*U),o=t.createImageData(s,r),a=o.data,a.fill(255),l=new Float32Array(s*r)},render(v,T){k=T,v.updateMatrixWorld(),T.updateMatrixWorld(),c=s*.5*T.projectionMatrix.elements[0],u=r*.5*T.projectionMatrix.elements[5],l.fill(0),D.length=0,v.traverseVisible(U=>{U.isMesh&&(U.material.transparent?D.push(U):P(U))}),D.forEach(P),t.putImageData(o,0,0)}}}var Dx=new rr(1,14,10),we=(i,t,e,n,s,r,o,a)=>de(i,Dx,t,e,n,s,r,o,a);function Pe(i,t,e,n=16){let s=[],r=[];e.forEach(([l,c,u,h=0,d=0],f)=>{for(let _=0;_<n;_++){let y=2*St*_/n;s.push(d+c*Math.cos(y),l,h+u*Math.sin(y));let m=f*n+_,p=f*n+(_+1)%n;f&&r.push(m-n,m,p,p,p-n,m-n)}});let o=(e.length-1)*n;for(let l=1;l<n-1;l++)r.push(0,l,l+1,o,o+l+1,o+l);let a=new ln;return a.setAttribute("position",new xe(s,3)),a.setIndex(r),a.computeVertexNormals(),de(i,a,t)}function ai(i,t,e,n){let s=new ii(e.map(r=>new V(...r)));return de(i,new wi(s,7,n,5,!1),t)}

// Avatar rigs, room navigation, event handling and game loop
function Vc(i, t, preview=false) {
  let e = ut(i),
    n = ut(e),
    s = ut(n),
    r = ut(s, 0, 0.57, 0),
    o = t ? 2169376 : 1381663,
    a = t ? 3352362 : 2236714,
    l = t ? 16101e3 : 13075808,
    d = t ? 15655366 : 2238003,
    f = t ? 0.944 : 1.021;
  ((e.name = t ? "MyLove" : "Aryan"),
    (n.name = "Hips"),
    (s.name = "Chest"),
    (r.name = "Head"),
    e.scale.setScalar(f),
    Ti(e, 0.065, 0.04, 1.05, 0.71, 0.6));
  let _ = Ti(e, 0.14, -0.25, 0.7, 1.5, 0.28);
  _.rotation.z = 0.42;
  let m = ut(n, 0, -0.045, 0);
  m.name = "Coat";
  let hipsSlot = ut(n),
    chestSlot = ut(s),
    coatSlot = ut(m);
  (Pe(
    r,
    l,
    [
      [-0.038, t ? 0.056 : 0.042, 0.061, 0.054],
      [-0.016, t ? 0.097 : 0.081, 0.098, 0.039],
      [0.039, t ? 0.139 : 0.129, 0.127, 0.019],
      [0.106, 0.15, 0.141, 0.008],
      [0.178, 0.151, 0.136],
      [0.232, 0.13, 0.121],
      [0.262, 0.086, 0.085],
      [0.277, 0.023, 0.028],
    ],
    24,
  ),
    we(r, l, 0, 0.06, 0.144, 0.014, 0.019, 0.015),
    r.scale.set(t ? 1 : 0.94, t ? 0.977 : 1, 1));
  let p = [];
  (t && we(r, 15316570, 0.016, 0.056, 0.153, 0.004, 0.004, 0.004),
    ai(
      r,
      9518138,
      [
        [-0.031, 0.029, 0.143],
        [0, 0.022, 0.147],
        [0.031, 0.029, 0.143],
      ],
      0.0037,
    ));
  for (let g of [-1, 1]) {
    (we(r, l, g * 0.144, 0.07, 0, 0.026, 0.038, 0.026),
      t && we(r, 16171888, g * 0.151, 0.028, 0.023, 0.012, 0.016, 0.011));
    let x = ut(r, g * 0.062, 0.089, 0.138);
    ((x.name = g > 0 ? "EyeL" : "EyeR"),
      (x.rotation.y = g * 0.35),
      p.push(x),
      we(x, 16775402, 0, 0, 0, 0.031, 0.018, 0.007),
      we(x, 3153952, 0, 0, 0.005, 0.016, 0.019, 0.006),
      we(x, 16777215, -0.005, 0.006, 0.012, 0.004, 0.004, 0.002),
      ai(
        x,
        o,
        [
          [-0.032, 0.006, 0.001],
          [0, 0.017, 0.009],
          [0.032, 0.007, 0.002],
        ],
        t ? 0.0045 : 0.003,
      ),
      ai(
        x,
        o,
        [
          [-0.031, 0.036 - g * 0.005, 0],
          [0, 0.042, 0.005],
          [0.03, 0.036 + g * 0.005, 0],
        ],
        0.005,
      ),
      t && we(x, 15175288, 0.013 * g, -0.033, -0.001, 0.026, 0.009, 0.003));
  }
  if ((we(r, o, 0, 0.163, -0.057, 0.174, 0.166, 0.151), we(r, o, 0, 0.247, -0.002, 0.164, 0.091, 0.156), t)) {
    for (let g = -6; g <= 6; g++) {
      let x = g * 0.328,
        A = Math.sin(x),
        F = -Math.cos(x),
        R = -0.159 + 0.027 * Math.sin(g * 17),
        L = Pe(
          r,
          g % 3 ? o : a,
          [
            [R, 0.009, 0.013, 0.178 * F + 0.037, A * 0.227],
            [R + 0.049, 0.048, 0.054, 0.173 * F + 0.006, A * 0.192],
            [-0.023, 0.059, 0.064, 0.166 * F, A * 0.158],
            [0.066, 0.051, 0.052, 0.159 * F, A * 0.171],
            [0.154, 0.052, 0.057, 0.143 * F, A * 0.149],
            [0.226, 0.064, 0.065, 0.135 * F, A * 0.136],
            [0.294, 0.043, 0.051, 0.093 * F, A * 0.102],
            [0.329, 0.012, 0.02, 0.066 * F, A * 0.052],
          ],
          10,
        );
    }
    for (let g of [-1, 1])
      (Pe(
        r,
        a,
        [
          [-0.112, 0.004, 0.012, 0.131, g * 0.205],
          [-0.058, 0.029, 0.039, 0.104, g * 0.181],
          [0.044, 0.042, 0.047, 0.058, g * 0.151],
          [0.119, 0.037, 0.047, 0.08, g * 0.149],
          [0.19, 0.056, 0.048, 0.111, g * 0.106],
          [0.272, 0.053, 0.046, 0.091, g * 0.068],
          [0.318, 0.032, 0.028, 0.039, g * 0.031],
        ],
        12,
      ),
        ai(
          r,
          o,
          [
            [0.018 * g, 0.294, 0.097],
            [0.027 * g, 0.222, 0.169],
            [0.07 * g, 0.157, 0.171],
            [0.127 * g, 0.127, 0.123],
          ],
          0.009,
        ));
  } else {
    for (let g = 0; g < 10; g++) {
      let x = g / 9 - 0.5,
        A = we(
          r,
          g % 3 ? o : a,
          0.233 * x,
          0.245 + 0.035 * Math.cos(x * 4),
          0.114 - 0.258 * x * x,
          0.093,
          0.066,
          0.069,
        );
      A.rotation.z = -0.33 + 0.28 * x;
    }
    for (let g = 0; g <= 8; g++) {
      let x = (g - 4) * 0.033;
      Pe(
        r,
        g % 3 ? o : a,
        [
          [0.158 + 0.013 * Math.cos(g), 0.003, 0.006, 0.161 - 2.75 * x * x, x + 0.02],
          [0.207, 0.032, 0.031, 0.153 - 2.7 * x * x, x + 0.006],
          [0.263, 0.045, 0.032, 0.131 - 2.99 * x * x, x - 0.021],
          [0.304, 0.027, 0.03, 0.066 - 2 * x * x, x - 0.034],
        ],
        9,
      );
    }
    for (let g of [-1, 1])
      (we(r, o, g * 0.147, 0.122, 0.043, 0.019, 0.079, 0.027),
        ai(
          r,
          4796466,
          [
            [g * 0.002, 0.043, 0.148],
            [g * 0.022, 0.047, 0.15],
            [g * 0.045, 0.038, 0.14],
          ],
          0.0048,
        ),
        ai(
          r,
          5912628,
          [
            [g * 0.103, 0.009, 0.079],
            [g * 0.064, -0.014, 0.105],
            [g * 0.024, -0.029, 0.11],
          ],
          0.004,
        ));
  }
  let C = [],
    limbs = [];
  for (let g of [-1, 1]) {
    let x = ut(n, 0.088 * g, -0.008, 0),
      A = ut(x, 0, -0.421, 0),
      F = ut(A, 0, -0.402, 0),
      R = ut(s, g * (t ? 0.164 : 0.201), 0.38, 0),
      L = ut(R, 0, -0.276, 0);
    for (let [O, P] of Object.entries({ hip: x, knee: A, foot: F, arm: R, elbow: L }))
      P.name = O + (g < 0 ? "R" : "L");
    C.push({ s: g, hip: x, knee: A, foot: F, arm: R, elbow: L });
    limbs.push({ s: g, hipSlot: ut(x), kneeSlot: ut(A), footSlot: ut(F), armSlot: ut(R), elbowSlot: ut(L) });
  }
  let currentOutfit = fr(t ? "outfit-her" : "outfit-him", "default");
  const extraHead = ut(r), extraBody = ut(s);
  const styleKey = t ? "style-her" : "style-him";
  let style=fr(styleKey,{extras:[],tint:"Original"});
  let applied="";
  function setOutfit(oid,options=style) {
    style={extras:[...options.extras],tint:options.tint};
    const signature=JSON.stringify([oid,style]);
    if(signature===applied)return;
    applied=signature;
    if(!preview)ha(styleKey,style);
    extraHead.clear();extraBody.clear();
    accessories(extraHead,extraBody,style,{ut,Q,ball:(parent,x,y,z,w,h,d,color)=>we(parent,color,x,y,z,w,h,d),line:ai});
    currentOutfit = oid || "default";
    if(!preview)ha(t ? "outfit-her" : "outfit-him", currentOutfit);
    applyOutfit(
      {
        THREE: { CanvasTexture: Xo, SRGBColorSpace: "srgb", RepeatWrapping: 1000, MeshStandardMaterial: $o },
        be: we,
        Pe,
        Qn: ai,
        ut,
        coatSlot,
        chestSlot,
        hipsSlot,
        limbs,
      },
      t,
      currentOutfit,{shoe:shoeColor(style)},
    );
  }
  setOutfit(currentOutfit);
  let E = 0,
    M = 0,
    z = 0,
    D = 0,
    w = 0;
  function N(g, x, A, F) {
    let R = 1 - Math.exp(-x * 11);
    ((E += (Math.min(1, A / 1.85) - E) * R),
      (M += x * A * 4.42),
      (D += ((F === "dance" ? 1 : 0) - D) * R),
      (z += ((F === "sit" ? 1 : 0) - z) * R),
      (w += ((F === "hug" ? 1 : 0) - w) * R));
    let L = (g + (t ? 0.7 : 0)) % 4.13;
    for (let U of p) U.scale.y = L < 0.16 ? Math.max(0.08, Math.abs(L - 0.08) * 12.5) : 1;
    let O = g * 4.35 + (t ? 0 : St),
      P = Math.sin(O),
      k = Math.cos(O),
      v = Math.cos(O * 2),
      T = Math.sin(g * 2.3 + (t ? 0 : 1));
    ((n.position.y = 0.918 + (0.604 / f - 0.918) * z + E * 0.024 * Math.cos(M * 2) + D * (0.035 * v - 0.047)),
      (n.position.x = D * 0.111 * P),
      (s.position.y = 0.004 * T),
      s.rotation.set(
        0.038 * E + 0.074 * z + 0.092 * D * k,
        0.095 * E * Math.sin(M) + D * 0.39 * k,
        -0.018 * T + 0.16 * D * P,
      ),
      (r.rotation.y = 0.1 * Math.sin(g * 1.2) * !E + D * 0.16 * P),
      (r.rotation.x = -0.04 + T * 0.021 - D * 0.1 * v),
      m &&
        ((m.rotation.x = -1.44 * z - 0.078 * E - 0.068 * D),
        (m.scale.x = 1 + E * 0.15 + D * 0.16),
        (m.rotation.z = D * 0.09 * P),
        (m.rotation.y = E * 0.09 * Math.sin(M))),
      (r.rotation.z = 0.175 * w),
      (r.position.x = 0.09 * w),
      (n.position.z = -0.012 * w),
      (s.rotation.z += w * 0.025 * T),
      (s.rotation.x += w * (t ? 0.08 : 0.112)),
      (r.rotation.x += w * (t ? -0.11 : 0.2)));
    for (let { s: U, hip: Z, knee: H, foot: lt, arm: B, elbow: Y } of C) {
      let $ = Math.sin(M) * U * E,
        it = Math.max(0, Math.cos(M) * U) * E;
      ((Z.rotation.x = -$ * 0.48 - it * 0.31 - z * 1.57 - D * (0.24 + 0.21 * U * k)),
        (Z.rotation.z = U * (0.062 - 0.05 * z) + D * (0.15 * U + 0.12 * P)),
        (H.rotation.x = it * 0.74 + z * 1.55 + D * (0.47 + 0.37 * U * k)),
        (lt.rotation.x = -(Z.rotation.x + H.rotation.x) * 0.77),
        (lt.rotation.y = U * 0.12),
        (B.rotation.y = 0),
        (B.rotation.x = 0.056 + $ * 0.42 - z * 0.39 - D * (0.73 + 0.48 * k * U)),
        (B.rotation.z = U * (0.112 + 0.039 * E - 0.09 * z + D * (0.76 + U * 0.59 * P))),
        (Y.rotation.x = -0.13 - 0.14 * E - 1.05 * z - D * (1.19 + 0.49 * U * k)),
        (Y.rotation.z = -U * (0.047 + 0.16 * z + 0.21 * D)),
        (B.rotation.x += ((t ? -1.13 : -1.53) - B.rotation.x) * w),
        (B.rotation.z += U * 0.11 * w),
        (Y.rotation.order = "YXZ"),
        (Y.rotation.y = -U * 1.13 * w),
        (Y.rotation.x += ((t ? -0.89 : -1.4) - Y.rotation.x) * w),
        (Y.rotation.z -= U * 0.39 * w));
    }
    let mp = window.__OUR_HOUSE_MOMENT_POSE__ || "";
    if (mp && kt === "bath") {
      let sw = Math.sin(g * 2.1),
        sw2 = Math.sin(g * 6.2);
      if (mp === "splash") {
        s.rotation.x += 0.18 + 0.09 * Math.abs(Math.sin(g * 9.2));
        r.rotation.x -= 0.12 + 0.06 * Math.sin(g * 9.2);
        for (let { s: U, arm: B, elbow: Z } of C) {
          let ph = g * 9.2 + (U > 0 ? 0 : Math.PI);
          B.rotation.x = -1.15 + 0.58 * Math.sin(ph);
          B.rotation.z = U * (0.28 + 0.18 * Math.cos(ph));
          Z.rotation.x = -0.45 + 0.35 * Math.cos(ph);
        }
      } else if (mp === "kiss") {
        for (let U of p) U.scale.y = 0.08;
        s.rotation.x += t ? 0.17 : 0.19;
        r.rotation.x += t ? -0.18 : 0.08;
        r.rotation.z += t ? 0.19 : -0.19;
        s.rotation.z += 0.03 * sw;
        for (let { s: U, arm: B, elbow: Z } of C) {
          B.rotation.x = -1.18;
          B.rotation.z = U * 0.16;
          Z.rotation.x = -0.95;
          Z.rotation.y = -U * 0.95;
        }
      } else if (mp === "hug") {
        s.rotation.z += 0.05 * sw;
        r.rotation.z += (t ? 0.22 : -0.22) + 0.04 * sw;
        for (let { s: U, arm: B, elbow: Z } of C) {
          B.rotation.x = -1.28;
          B.rotation.z = U * 0.14;
          Z.rotation.x = -1.15;
          Z.rotation.y = -U * 1.08;
        }
      } else if (mp === "cuddle") {
        s.rotation.x -= 0.14;
        if (t) {
          s.rotation.z += 0.24 + 0.02 * sw;
          r.rotation.z += 0.34;
          r.rotation.x += 0.06;
          for (let U of p) U.scale.y = 0.12;
          for (let { s: U, arm: B, elbow: Z } of C) {
            B.rotation.x = -0.42;
            Z.rotation.x = -0.95;
            Z.rotation.y = -U * 0.35;
          }
        } else {
          s.rotation.z -= 0.08 + 0.02 * sw;
          r.rotation.z -= 0.18;
          r.rotation.x += 0.1;
          for (let { s: U, arm: B, elbow: Z } of C) {
            if (U > 0) {
              B.rotation.x = -1.15;
              B.rotation.z = 0.65;
              Z.rotation.x = -0.85;
              Z.rotation.y = -0.55;
            } else {
              B.rotation.x = -0.35;
              Z.rotation.x = -0.8;
            }
          }
        }
      } else if (mp === "wash") {
        if (!t) {
          s.rotation.x += 0.16;
          for (let { s: U, arm: B, elbow: Z } of C) {
            B.rotation.x = -1.82 + 0.12 * Math.sin(g * 6.2 + (U > 0 ? 0 : 1.6));
            B.rotation.z = U * (0.18 + 0.09 * Math.cos(g * 6.2));
            Z.rotation.x = -0.55 + 0.16 * sw2;
            Z.rotation.y = -U * 0.42;
          }
        } else {
          r.rotation.x -= 0.28 + 0.05 * sw;
          for (let U of p) U.scale.y = 0.09;
        }
      } else if (mp === "sleep") {
        let br = Math.sin(g * 1.15);
        s.rotation.x -= 0.24 + 0.03 * br;
        s.rotation.z += t ? 0.12 : -0.08;
        r.rotation.x += 0.14 + 0.02 * br;
        r.rotation.z += t ? 0.28 : -0.18;
        for (let U of p) U.scale.y = 0.07;
        for (let { s: U, arm: B, elbow: Z } of C) {
          B.rotation.x = -0.32;
          Z.rotation.x = -0.88;
        }
      } else if (mp === "sway") {
        let w2 = Math.sin(g * 1.85);
        n.position.x += 0.07 * w2;
        s.rotation.z += 0.08 * w2;
        r.rotation.z += (t ? 0.18 : -0.18) - 0.05 * w2;
        s.rotation.y += 0.16 * Math.cos(g * 1.85);
        for (let { s: U, arm: B, elbow: Z } of C) {
          B.rotation.x = -1.05;
          B.rotation.z = U * 0.24;
          Z.rotation.x = -0.92;
          Z.rotation.y = -U * 0.75;
        }
      }
    } else if (kt === "lounge" && atTable()) {
      __bdayCtrl.applyPose(t, g, { hips: n, chest: s, head: r, eyes: p, limbs: C, root: e });
    }
  }
  return {
    root: e,
    pose: N,
    rig: { hips: n, chest: s, head: r, eyes: p, limbs: C, root: e },
    setOutfit,
    getOutfit: () => currentOutfit, style:()=>structuredClone(style),
  };
}
var tt = (i) => document.getElementById(i),
  Ux = {
    map: "M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3ZM9 2v17m6-14v17",
    hand: "M12 2l2.7 7L22 12l-7.3 2.7L12 22l-2.7-7.3L2 12l7.3-3Z",
    heart: "M12 21C7 17 2 13 2 8a5.5 5.5 0 0110-3 5.5 5.5 0 0110 3c0 5-5 9-10 13z",
    mute: "M11 4 5.5 9H2v6h3.5l5.5 5zM16 10l5 5m0-5-5 5",
    sound: "M11 4 5.5 9H2v6h3.5l5.5 5zM15 8q4 4 0 8m3-11q7 7 0 14",
    edit: "M15 5l4 4M4 16 17 3q1-1 2 0l2 2q1 1 0 2L8 20l-5 1z",
    full: "M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5",
    help: "M9 9a3 3 0 1 1 4.8 2.4Q12 12.5 12 14m0 3h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0",
    photo:
      "M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2zM3 17l5-5 4 4 4-5 5 5M11 8a2 2 0 1 1-4 0 2 2 0 1 1 4 0",
    bench: "M2 14h20v3H2zM5 17v4m14-4v4M4 5h16v5H4zM6 10v4m12-4v4",
    dance:
      "M9 17V6l11-3v12M9 17a3.4 2.8 0 1 1-6.8 0 3.4 2.8 0 1 1 6.8 0M20 15a3.4 2.8 0 1 1-6.8 0 3.4 2.8 0 1 1 6.8 0M9 10l11-3",
    mouse: "M5 9a7 7 0 1 1 14 0v6a7 7 0 1 1-14 0zM12 6v4",
    x: "M6 6l12 12M18 6 6 18",
    prev: "M15 5l-7 7 7 7",
    next: "M9 5l7 7-7 7",
  };
function Jc(i, t) {
  i.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="' + Ux[t] + '"/></svg>';
}
document.querySelectorAll("[data-icon]").forEach((i) => Jc(i, i.dataset.icon));
var ua = "<!DOCTYPE html>" + document.documentElement.outerHTML,
  Nx = [],
  nf = window.__OUR_HOUSE_GIFT__ ?? null,
  pe = nf || {
    from: "Aryan",
    to: "My Love",
    note: "Every room holds a little piece of us.",
    hello: "I made this for you \u2661",
    pics: [...Nx],
    captions: [
      "My favourite place is next to you.",
      "I kept the flowers.",
      "That laugh. Always that laugh.",
      "I was probably looking at you.",
      "You make the light look good.",
      "Caught smiling.",
      "Can we sit here a little longer?",
      "An elevator mirror, of course.",
      "Next time, let\u2019s take this one together.",
    ],
    video: null,
  },
  Xc;
function sf(i) {
  return new Promise((t, e) => {
    if (!Xc) return e();
    let n = Xc.transaction("museum", i ? "readwrite" : "readonly"),
      s = n.objectStore("museum"),
      r = i ? s.put(i, "current") : s.get("current");
    ((n.oncomplete = () => t(r.result)), (n.onabort = n.onerror = () => e()));
  });
}
async function Fx() {
  if (nf) {
    tt("edit").hidden = !0;
    return;
  }
  try {
    ((Xc = await new Promise((i, t) => {
      let e = indexedDB.open("our-museum-v1", 1);
      ((e.onupgradeneeded = () => e.result.createObjectStore("museum")),
        (e.onsuccess = () => i(e.result)),
        (e.onerror = t));
    })),
      (pe = (await sf()) || pe));
  } catch {}
}
var Ku, ju;
function Kn(i) {
  ((tt("notice").textContent = i),
    (tt("notice").hidden = !1),
    clearTimeout(Ku),
    (Ku = setTimeout(() => (tt("notice").hidden = !0), 3800)));
}
function es(i) {
  (clearTimeout(ju),
    (tt("speech").textContent = i),
    (tt("speech").style.opacity = i ? 1 : 0),
    (ju = setTimeout(() => (tt("speech").style.opacity = 0), 7200)));
}
var Ii = new Wo(),
  ie = new je(51, 1, 0.06, 375),
  Pi = tt("world"),
  fa = new ta(),
  is;
try {
  let i = Pi.getContext("webgl2", { antialias: !0, alpha: !1 });
  i &&
    ((is = new Go({ canvas: Pi, context: i, antialias: !0 })),
    is.setPixelRatio(Math.min(1.75, devicePixelRatio)));
} catch {}
is || (is = $u(Pi));
function rf() {
  ((ie.aspect = innerWidth / innerHeight),
    (ie.fov = ie.aspect < 0.85 ? 68 : ie.aspect < 1.25 ? 58 : 51),
    ie.updateProjectionMatrix(),
    is.setSize(innerWidth, innerHeight, !1));
}
rf();
addEventListener("resize", rf);
var Kr = new on();
Ii.add(Kr);
Ii.background = new jt(2233366);
window.__OUR_HOUSE_MIRRORS__ = createMirrorSystem({
  Mesh: gn,
  PlaneGeometry: sr,
  ShaderMaterial: ni,
  WebGLRenderTarget: bi,
  PerspectiveCamera: je,
  Matrix4: ye,
  Vector3: V,
  Vector4: Ce,
  Plane: zn,
  LinearFilter: 1006,
  Color: jt,
});
var mr = Vu(Kr),
  Dn = Vc(Ii, !0),
  wn = Vc(Ii, !1),
  wt = Dn.root.position,
  Nt = wn.root.position;
const couple=[Dn,wn],lifeTools={ut,Q,ne,vn,Et,bn,Ve,ball:$t}, climate=weather(vn);
window.__OUR_HOUSE_HER__ = Dn;
window.__OUR_HOUSE_HIM__ = wn;
tt("wardrobe-btn") && (tt("wardrobe-btn").onclick = () => Is("wardrobe", "her"));
window.__OUR_HOUSE_MINIMAP__ = createMinimap({ onSelectRoom: (i) => Ps(i) });
window.__OUR_HOUSE_MOMENTS__ = createCoupleMomentsBar({
  onMoment: (mode, m) => {
    window.__OUR_HOUSE_MOMENT_POSE__ = m.id;
    playMomentSound(m.id);
    es(m.line);
    if (mode === "bath") {
      if (m.id === "hug" || m.id === "kiss") {
        wt.set(-1.12, 0.35, -3.18);
        Nt.set(-1.58, 0.35, -3.18);
        Dn.root.rotation.y = -St / 2;
        wn.root.rotation.y = St / 2;
        te = "hug";
      } else if (m.id === "cuddle") {
        wt.set(-1.14, 0.34, -3.46);
        Nt.set(-1.56, 0.34, -3.48);
        Dn.root.rotation.y = -0.08;
        wn.root.rotation.y = 0.06;
        te = "sit";
      } else if (m.id === "sleep") {
        wt.set(-1.1, 0.32, -3.52);
        Nt.set(-1.6, 0.32, -3.52);
        Dn.root.rotation.y = 0;
        wn.root.rotation.y = 0;
        te = "sit";
      } else if (m.id === "wash") {
        wt.set(-0.98, 0.35, -3.18);
        Nt.set(-1.52, 0.35, -3.18);
        Dn.root.rotation.y = -St / 2;
        wn.root.rotation.y = St / 2;
        te = "sit";
      } else {
        wt.set(-0.78, 0.35, -3.18);
        Nt.set(-1.96, 0.35, -3.18);
        Dn.root.rotation.y = -St / 2;
        wn.root.rotation.y = St / 2;
        te = "sit";
      }
    } else if (mode === "shower") {
      if (m.id === "hug" || m.id === "kiss") {
        wt.set(3.72, 0.18, 1.98);
        Nt.set(4.06, 0.18, 1.98);
        Dn.root.rotation.y = St / 2;
        wn.root.rotation.y = -St / 2;
        te = "hug";
      } else if (m.id === "sway") {
        wt.set(3.62, 0.18, 1.98);
        Nt.set(4.18, 0.18, 1.98);
        Dn.root.rotation.y = St / 2;
        wn.root.rotation.y = -St / 2;
        te = "dance";
      } else if (m.id === "wash") {
        wt.set(3.65, 0.18, 1.98);
        Nt.set(4.12, 0.18, 1.98);
        Dn.root.rotation.y = St / 2;
        wn.root.rotation.y = -St / 2;
        te = "";
      } else {
        wt.set(3.52, 0.18, 1.98);
        Nt.set(4.18, 0.18, 1.98);
        Dn.root.rotation.y = St / 2;
        wn.root.rotation.y = -St / 2;
        te = "";
      }
    }
  },
  onExit: (mode) => {
    window.__OUR_HOUSE_MOMENT_POSE__ = "";
    setShowerSound(!1);
    if (mode === "bath") {
      if (Gr) {
        wt.copy(Gr[0]);
        Nt.copy(Gr[1]);
        Gr = null;
      } else {
        wt.set(-1.3, 0, -1.4);
        Nt.set(-2.2, 0, -1.4);
      }
      Zn.bath.bathing = !1;
      te = "";
      wt.y = 0;
      Nt.y = 0;
      es("Want to put on the bathrobes? ♡");
    } else {
      wt.set(2.35, 0, 2.05);
      Nt.set(2.35, 0, 1.25);
      Zn.bath.shower = !1;
      te = "";
      wt.y = 0;
      Nt.y = 0;
      es("Bathrobes are right on the rack ♡");
    }
  },
});
window.__OUR_HOUSE_TOILET__ = () => {
  if (kt !== "wc") return;
  Zn.wc = Zn.wc || {};
  if (Zn.wc.using && te === "sit") {
    Zn.wc.using = !1;
    if (Gr) {
      wt.copy(Gr[0]);
      Nt.copy(Gr[1]);
      Gr = null;
    } else {
      wt.set(0.455, 0, 0.774);
      Nt.set(-0.6, 0, 0.65);
    }
    wt.y = 0;
    Nt.y = 0;
    te = "";
    return;
  }
  Zn.wc.using = !0;
  Zn.wc.lid = !0;
  Gr = [wt.clone(), Nt.clone()];
  fn = [];
  ts = [];
  We = {};
  wt.set(-2.24, 0.02, -1.772);
  Dn.root.rotation.y = St / 2;
  Nt.set(-1.35, 0, -1.25);
  wn.root.rotation.y = Math.atan2(wt.x - Nt.x, wt.z - Nt.z);
  wn.root.visible = !0;
  te = "sit";
  Ee = 0.72;
  Jn = 0.24;
  Ci = 2.9;
};
window.__OUR_HOUSE_BATH__ = (mode) => {
  if (kt !== "bath") {
    window.__OUR_HOUSE_MOMENTS__?.hide();
    return;
  }
  if (mode === "bath") {
    Zn.bath.bath = !0;
    Zn.bath.bathing = !0;
    Zn.bath.shower = !1;
    te = "sit";
    Gr = [wt.clone(), Nt.clone()];
    fn = [];
    ts = [];
    We = {};
    wt.set(-0.72, 0.35, -3.18);
    Nt.set(-2.02, 0.35, -3.18);
    Dn.root.rotation.y = -St / 2;
    wn.root.rotation.y = St / 2;
    Ee = 0;
    Jn = 0.22;
    Ci = 3.9;
    window.__OUR_HOUSE_MOMENT_POSE__ = "";
    setShowerSound(!1);
    playBathFill();
    es("Warm bath together ♡");
    window.__OUR_HOUSE_MOMENTS__?.show("bath");
    window.__OUR_HOUSE_MOMENTS__?.spawnFx("bubble", 8);
  } else if (mode === "shower") {
    Zn.bath.shower = !0;
    Zn.bath.bathing = !1;
    te = "";
    fn = [];
    ts = [];
    We = {};
    wt.set(3.52, 0.18, 1.98);
    Nt.set(4.18, 0.18, 1.98);
    Dn.root.rotation.y = St / 2;
    wn.root.rotation.y = -St / 2;
    Ee = 0.65;
    Jn = 0.16;
    Ci = 4.1;
    window.__OUR_HOUSE_MOMENT_POSE__ = "";
    setShowerSound(!0);
    es("Wait, the water is actually so warm ♡");
    window.__OUR_HOUSE_MOMENTS__?.show("shower");
    window.__OUR_HOUSE_MOMENTS__?.spawnFx("bubble", 8);
  } else {
    window.__OUR_HOUSE_MOMENTS__?.hide();
    if (Gr) {
      wt.copy(Gr[0]);
      Nt.copy(Gr[1]);
      Gr = null;
    } else {
      wt.set(-1.3, 0, -1.4);
      Nt.set(-2.2, 0, -1.4);
    }
    te = "";
    Zn.bath.bathing = !1;
    wt.y = 0;
    Nt.y = 0;
  }
};
const walkHer = createStride(Dn.rig);
const walkHim = createStride(wn.rig);
const duet = createDuet(Dn, wn, { chime: Ln, burst: spawnConfetti, save: ha, load: fr, stop: () => en("") });
const closet=createCloset({actors:[Dn,wn],Scene:Wo,Camera:je,Color:jt,scene:Ii,make:Vc,save:ha,load:fr,chime:Ln,
  Renderer:canvas=>canvas.getContext("webgl2",{antialias:true,preserveDrawingBuffer:true})?new Go({canvas,antialias:true,preserveDrawingBuffer:true}):$u(canvas)});
const magnet=createMagnet({ut,Qt,ne,vn,Ve,Et,load:fr,save:ha,stopAmbient:()=>{if(Wr)tt("music").click()},open:()=>Is("magnet")});
const pantry=createPantry({hero:Dn,partner:wn,group:ut,notify:Kn,say:es,chime:Ln,exit:()=>{if(Be)$r()},close:()=>tt("panel").close(),save:ha,load:fr,reach});
const stage = createStage(__bdayCtrl, Dn, wn);
let birthdayRequested = false,
  arriving = false,
  queuedAction = "";
const atTable = () => __bdayBar.isOpen() && !arriving;
function playAction(action) {
  if (arriving) {
    queuedAction = action;
    return;
  }
  if (action === "concert") {
    __bdayBar.setPhase("A BTS concert, together ♡");
    openBtsConcert({
      actors: couple,
      Scene: Wo,
      Camera: je,
      Color: jt,
      HemisphereLight: Qo,
      DirectionalLight: Nr,
      ut,
      Q,
      Kt: $t,
      Ye: Ve,
      Mesh: gn,
      PlaneGeometry: sr,
      MeshBasicMaterial: ys,
      CanvasTexture: Xo,
      Renderer: (canvas) =>
        canvas.getContext("webgl2", { antialias: true, preserveDrawingBuffer: true })
          ? new Go({ canvas, antialias: true, preserveDrawingBuffer: true })
          : $u(canvas),
    });
    return;
  }
  if (action === "crown") {
    __bdayCtrl.cakeCut = Zn.lounge.cakeCut = false;
    __bdayCtrl.candlesLit = Zn.lounge.lit = true;
    __bdayCtrl.candleGlows = [1, 1];
    __bdayCtrl.giftOpen = false;
  }
  stage.cue();
  stopBirthdaySong();
  __bdayCtrl.setAction(action, Zn.lounge);
}
function leaveParty() {
  birthdayRequested = arriving = false;
  queuedAction = "";
  stopBirthdaySong();
  __bdayCtrl.activeAction = "";
  __bdayCtrl.candleGlows = __bdayCtrl.candlesLit ? [1, 1] : [0, 0];
  __bdayCtrl.confettiQueue = __bdayCtrl.heartTimer = __bdayCtrl.sparkleTimer = __bdayCtrl.noteTimer = 0;
  __bdayBar.hide();
  document.body.classList.remove("celebrating");
  fn = [];
  ts = [];
  Ee = 0.29;
  Jn = 0.21;
  Ci = 3.8;
  es("");
}
const __bdayBar = createBirthdayBar({ onAction: playAction, onClose: leaveParty });
function approachTable() {
  birthdayRequested = false;
  en("");
  gf();
  const table = __bdayCtrl.stage.table.position;
  fn = ga(wt, { x: table.x - 0.44, z: table.z - 1.1 });
  ts = ga(Nt, { x: table.x + 0.44, z: table.z - 1.1 });
  if (!fn.length || !ts.length) {
    fn = [];
    ts = [];
    Kn("Move away from the furniture and try again.");
    return;
  }
  arriving = true;
  document.body.classList.add("celebrating");
  __bdayBar.setPhase("Walking to the cake…");
  __bdayBar.setStats(__bdayCtrl.getStats());
  __bdayBar.show();
  es("");
}
function partyWalk(dt) {
  const a = Qu(Dn.root, fn, 2.8, dt);
  const b = Qu(wn.root, ts, 2.94, dt);
  if (!fn.length) da(Dn.root, 0.24, dt);
  if (!ts.length) da(wn.root, -0.4, dt);
  if (!fn.length && !ts.length) {
    arriving = false;
    stage.reset();
    __bdayBar.setPhase("Happy 19th, " + pe.to + "!");
    if (queuedAction) playAction(queuedAction);
    else {
      playConfettiPop();
      __bdayCtrl.confettiQueue = 38;
    }
    queuedAction = "";
  }
  return [a, b];
}
__bdayCtrl.onPhaseChange = (txt) => __bdayBar.setPhase(txt);
__bdayCtrl.onStatsChange = (st) => __bdayBar.setStats(st);
__bdayCtrl.onSpeech = (msg) => es(msg + " ♡");
__bdayCtrl.onSoundEvent = (ev) => {
  if (ev === "song") playHappyBirthday();
  else if (ev === "blow") playBlowCandles();
  else if (ev === "cut") playCakeSlice();
  else if (ev === "bite") playBite();
  else if (ev === "pop") playConfettiPop();
  else if (ev === "applause") {
    playApplause();
    spawnConfetti(68);
  } else if (ev === "sparkle") playSparkle();
  else if (ev === "twirl") playTwirl();
  else if (ev === "kiss") playMomentSound("kiss");
};
window.__OUR_HOUSE_BIRTHDAY__ = {
  hide: leaveParty,
  isOpen: () => __bdayBar.isOpen(),
  syncProps: () => __bdayCtrl.syncHandProps({ ut, Q, Qt, wt: Et, Kt: $t, Ye: Ve }, Dn, wn),
  open() {
    if (__bdayBar.isOpen() || birthdayRequested || !Rs.length) return;
    if (Be) $r();
    document.querySelector("#couple-bar:not([hidden]) .cb-exit")?.click();
    if (te) en("");
    if (kt !== "lounge" || uf()) {
      Ps("lounge");
      birthdayRequested = Boolean($n);
      if (birthdayRequested || kt !== "lounge" || uf()) return;
    }
    approachTable();
  },
};
tt("bday-btn").onclick = () => window.__OUR_HOUSE_BIRTHDAY__.open();
for (let i of [...Kr.children]) i.isLight && Ii.add(i);
var Zn = {},
  dr = {},
  Me = null,
  kt = "museum",
  Be = null,
  Gr = null,
  Is = Ju({
    jump: Ps,
    run: th,
    active: () => ({ ...Me, data: pe }),
    current: () => kt,
    openPhoto: _r,
    focus: eh,
    sit: (i) => {
      (te !== "sit" || !i) && en(te === "sit" ? "" : "sit");
    },
    notice: Kn,
    say: es,
    states: Zn,
  }),
  $c = 0,
  te = "",
  Ee = 0.43,
  Jn = 0.182,
  Ci = 4.05,
  fn = [],
  ts = [],
  We = {},
  Yr = 0,
  Zr = 0,
  Rs = [],
  gr = 0,
  Xr = 0,
  Wr = !1,
  De = document.createElement("video");
De.loop = !0;
De.playsInline = !0;
De.muted = !0;
De.preload = "auto";
async function of(i) {
  let t = new Image();
  return ((t.src = i), await t.decode(), t);
}
async function af() {
  ((tt("sender").textContent = tt("name").textContent = pe.from),
    (tt("recipient").textContent = pe.to),
    (Rs = await Promise.all(pe.pics.map(of))),
    mr.update(pe, Rs),
    dr.lounge?.redraw(Rs),
    Me || jc(),
    De.pause(),
    De.removeAttribute("src"),
    pe.video && (De.src = pe.video),
    De.load(),
    kt === "museum" && te === "sit" && pe.video && Kc(),
    (Xr = -1),
    lf(0),
    es(pe.hello));
}
function lf(i) {
  if (i - Xr < (pe.video ? 1 / 25 : 1 / 13) && i >= Xr) return;
  Xr = i;
  let t = mr.screen;
  if (pe.video && De.readyState >= 2) {
    let e = De.videoWidth,
      n = De.videoHeight,
      s = Math.min(960 / e, 540 / n);
    ((t.fillStyle = "#16151b"),
      t.fillRect(0, 0, 960, 540),
      t.drawImage(De, (960 - e * s) / 2, (540 - n * s) / 2, e * s, n * s));
  } else {
    let e = [0, 4, 3, 2, 1, 5, 7, 8, 6],
      n = Math.floor(i / 6) % 9,
      s = (i % 6) / 6,
      r = (o, a) =>
        ws(t, Rs[o], 0, 0, 960, 540, 1 + 0.075 * a, [0.417, 0.05, 0.32, 0.13, 0.26, 0.14, 0.19, 0.16, 0.18][o]);
    (r(e[n], s), s > 0.82 && ((t.globalAlpha = (s - 0.82) / 0.18), r(e[(n + 1) % 9], 0), (t.globalAlpha = 1)));
  }
  mr.sm.map.needsUpdate = !0;
}
function Kc() {
  ((De.muted = !1),
    De.play().catch(() => {
      ((De.muted = !0), De.play().catch(() => Kn("Open the screen to play your video.")));
    }));
}
var Ri = (i, t, e) => Math.min(e, Math.max(t, i)),
  Ox = [
    [-3.49, 3.49, -1.45, 1.47],
    [-1.25, 1.25, 1.4, 2.04],
    [-1.61, 1.61, -4.23, -3.19],
  ],
  pa = [],
  cf = [],
  Xe = (i, t) =>
    ($e.includes(kt)
      ? Math.abs(i) < Pn + 5.55 && Math.abs(t) < 5.45
      : kt === "museum"
        ? Math.abs(i) < 7.68 && t > -7.68 && t < 9.68
        : kt==="garden" ? passable(i,t) : Math.abs(i) < Me.w - 0.35 && Math.abs(t) < Me.d - 0.35) &&
    !pa.some(([e, n, s, r]) => i > e && i < n && t > s && t < r),
  Le = (i, t) => Math.hypot(i.x - t.x, i.z - t.z);
function ma(i, t) {
  for (let e = 0, n = Math.max(1, Math.ceil(Le(i, t) * 12)); e <= n; e++)
    if (!Xe(i.x + ((t.x - i.x) * e) / n, i.z + ((t.z - i.z) * e) / n)) return !1;
  return !0;
}
var Bx = () =>
  pa
    .flatMap(([i, t, e, n]) =>
      [i - 0.11, t + 0.11].flatMap((s) => [e - 0.11, n + 0.11].map((r) => ({ x: s, z: r }))),
    )
    .filter((i) => Xe(i.x, i.z));
function ga(i, t) {
  if (!Xe(t.x, t.z)) return [];
  if (ma(i, t)) return [t];
  let e = [i, ...cf, t],
    n = e.map(() => 1 / 0),
    s = [],
    r = new Set();
  for (n[0] = 0; r.size < e.length; ) {
    let a = -1;
    for (let l = 0; l < e.length; l++) !r.has(l) && n[l] < (a < 0 ? 1 / 0 : n[a]) && (a = l);
    if (a < 0) return [];
    if (a === e.length - 1) break;
    (r.add(a),
      e.forEach((l, c) => {
        let u = n[a] + Le(e[a], l);
        !r.has(c) && u < n[c] && ma(e[a], l) && ((n[c] = u), (s[c] = a));
      }));
  }
  if (!Number.isFinite(n.at(-1))) return [];
  let o = [];
  for (let a = e.length - 1; a > 0; a = s[a]) o.unshift(e[a]);
  return o;
}
function da(i, t, e) {
  let n = t - i.rotation.y;
  i.rotation.y += Math.atan2(Math.sin(n), Math.cos(n)) * (1 - Math.exp(-e * 11));
}
function qc(i, t, e, n) {
  let s = i.position,
    r = s.x,
    o = s.z;
  return (
    Xe(s.x + t, s.z) && (s.x += t),
    Xe(s.x, s.z + e) && (s.z += e),
    (t || e) && da(i, Math.atan2(t, e), n),
    Math.hypot(s.x - r, s.z - o) / n
  );
}
function Qu(i, t, e, n) {
  if (!t.length) return 0;
  let s = i.position,
    r = t[0],
    o = Le(s, r),
    a = Math.min(1, (e * n) / Math.max(1e-4, o)),
    l = qc(i, (r.x - s.x) * a, (r.z - s.z) * a, n);
  return ((o < 0.07 || l < 0.001) && t.shift(), l);
}
var qr = null;
let gardenWalk=null;
function sitGarden(arbor){
  const previous=Me.seat;
  Me.seat=arbor?arborSeat:[-2.986,-1.881,.2];
  try{en("sit")}finally{Me.seat=previous}
}
function walkToWisteria(){
  if(te)en("");
  const entry={x:pathX(8.95),z:8.95};
  const inside=wt.x>5.8&&wt.x<9.6&&wt.z<8.95&&wt.z>-4;
  fn=inside?ga(wt,{x:pathX(1),z:1}):ga(wt,entry);
  if(!inside&&fn.length)for(let z=8;z>=1;z--)fn.push({x:pathX(z),z});
  gardenWalk=fn;
  Ee=inside?0:Math.atan2(wt.x-entry.x,wt.z-entry.z);
  Jn=.045;Ci=4.5;
  Kn("Walking to the wisteria garden · Move to take over");
}
function en(i) {
  if(i&&net.online&&net.remote?.room!==kt&&!receiving)return Kn("Meet in "+Yn[kt]+" to play together");
  if((i||te)&&net.online)broadcast("pose",i==="sit"&&Me.seat===arborSeat?"arbor":i||"");
  if (i !== "dance") duet.hide();
  if (i) birthdayRequested = false;
  $n = null;
  let t = wt.clone(),
    e = Nt.clone(),
    n = te;
  if (
    ((qr = null),
    te === "sit" && Gr && (wt.copy(Gr[0]), Nt.copy(Gr[1]), (Gr = null), De.pause()),
    i === "sit" && !Me.seat)
  )
    return kt === "bedroom" ? eh("sleep") : kt === "castle" ? Is("books") : (Ps("lounge"), en("sit"));
  if (
    ((i === "sit" || te === "sit") && $i("seat", 0.56),
    i === "dance" && te !== "dance" && Ln([64, 67, 72, 76]),
    i === "hug" && te !== "hug" && Ln([69, 72, 76, 79]),
    te === "hug" &&
      !i &&
      Le(wt, Nt) < 0.8 &&
      (Xe(wt.x + 0.48, wt.z) && (wt.x += 0.48), Xe(Nt.x - 0.48, Nt.z) && (Nt.x -= 0.48)),
    (te = i),
    (fn = []),
    (ts = []),
    (We = {}),
    i === "sit")
  ) {
    ((Gr = [wt.clone(), Nt.clone()]), ($c = li), (Xr = -1));
    let [s, r, o] = Me.seat;
    (wt.set(s - (kt === "kitchen" ? 0.535 : 0.446) * Math.cos(o), 0, r + 0.446 * Math.sin(o)),
      Nt.set(s + (kt === "kitchen" ? 0.535 : 0.446) * Math.cos(o), 0, r - 0.446 * Math.sin(o)),
      (Ee = kt === "garden" ? (Me.seat===arborSeat?0:St + o) : kt === "lounge" || kt === "museum" ? 0 : kt === "kitchen" ? 2.62 : o),
      (Jn = kt==="garden"?.08:.214),
      (Ci = Me.seat===arborSeat?4.7:3.43),
      (Dn.root.rotation.y = wn.root.rotation.y = o),
      es("This one\u2019s for you \u2661"),
      kt === "museum" && pe.video && Kc());
  } else if (i === "dance" || i === "hug") {
    let s = n === "hug" || n === "dance" ? (wt.x + Nt.x) / 2 : wt.x,
      r = wt.z,
      o = (a, l) => Xe(a - 1, l) && Xe(a + 1, l) && Xe(a, l) && Xe(a - 0.5, l) && Xe(a + 0.5, l);
    if (!o(s, r))
      t: for (let a = 0.27; a < 14; a += 0.27)
        for (let l = 0; l < 24; l++) {
          let c = s + a * Math.sin((l * St) / 12),
            u = r + a * Math.cos((l * St) / 12);
          if (o(c, u)) {
            ((s = c), (r = u));
            break t;
          }
        }
    if ((wt.set(s + 1, 0, r), Nt.set(s - 1, 0, r), i === "hug")) {
      let a = (wt.x + Nt.x) / 2;
      ((wt.x = a + 0.165),
        (Nt.x = a - 0.165),
        (Ee = 0.39),
        (Jn = 0.187),
        (Ci = 3.58),
        es("A little longer? \u2661"));
    } else ((Ee = 0), (Jn = 0.17), (Ci = 4.35), es("One more dance? \u2661"));
    n !== "sit" &&
      ma(t, wt) &&
      ma(e, Nt) &&
      t.x > e.x &&
      Le(e, Nt) < 4.5 &&
      ((qr = {
        a: t,
        b: e,
        goalA: wt.clone(),
        goalB: Nt.clone(),
        age: 0,
        duration: Math.max(0.53, Math.max(Le(t, wt), Le(e, Nt)) / 2.55),
      }),
      wt.copy(t),
      Nt.copy(e));
  } else ((Jn = 0.182), (Ci = 4.05));
  ((tt("hug").querySelector("span").textContent = i === "hug" ? "Let go" : "Hug"),
    tt("hug").setAttribute("aria-pressed", i === "hug"),
    (tt("dance").querySelector("span").textContent = i === "dance" ? "Stop" : "Dance"),
    (tt("sit").querySelector("span").textContent =
      i === "sit" ? "Stand up" : kt === "bedroom" ? "Get cozy" : "Sit together"),
    (tt("view").querySelector("span").textContent =
      kt === "museum" ? (i === "sit" ? "Watch" : "View photo") : "Explore"),
    tt("dance").setAttribute("aria-pressed", i === "dance"),
    tt("sit").setAttribute("aria-pressed", i === "sit"));
}
var zx = {
  cook:[-.65,2.55,-3.15,-.65,1.51,-5.13],
  fridge: [-4.12, 1.52, -0.98, -4.12, 1.33, -4.61],
  water: [-1.42, 3.32, 0.99, -1.42, 0.6, -3.12],
  gift: [0, 3.48, -1.61, 0, 3.48, -5.1],
  secret: [0, 2.11, 1.13, 0, 1.842, -4.89],
  umbrella: [0, 2.2, -4.78, 0, 2.1, -11.36],
  wish: [0, 2.67, 7, 0, 5.06, -9],
  peek: [-0.95, 2.46, -3.46, -2.21, 0.8, -1.75],
  sleep: [0, 4.06, -0.64, 0, 1.17, -3.86],
  lid: [0.63, 2.03, -1.55, -2.45, 0.84, -1.77],
};
function hf(i) {
  return i === "museum"
    ? { root: Kr, blocks: Ox, seat: [0, -3.71, St], spawn: [-0.02, 4.16, 0.547, 4.05, 0.182] }
    : (dr[i] || (dr[i] = Gu(i, Zn[i] ?? (Zn[i] = {}), Rs, Ps, Is, Kn)),
      i === "kitchen" && (dr[i].seat = [1.716, 0.565, St]),
      dr[i]);
}
function jc() {
  Ps("lounge");
}
var $e = ["gaming", "lounge", "landing"];
function ci(i) {
  return i === "gaming" ? -1 : ["lounge", "kitchen", "garden", "museum"].includes(i) ? 0 : 1;
}
var Jr = (i) => ci(i) * Pn,
  Qi,
  Yc,
  $n = null,
  Qc = !1;
function kx() {
  if (!Qi) {
    ((Qi = new on()),
      (Yc = $e
        .map((i) => {
          let t = hf(i),
            e = Jr(i);
          t.root.position.set(e, ci(i) * ri, 0);
          for (let n of t.doors) n.pos.x += e;
          return (
            t.seat && (t.seat[0] += e),
            Qi.add(t.root),
            t.blocks.map(([n, s, r, o]) => [n + e, s + e, r, o])
          );
        })
        .flat()));
    for (let i of [-1, 1]) {
      let t = Wu(i);
      Qi.add(t);
      for (let e of [-1, 1])
        Yc.push([(i * Pn) / 2 - 4.65, (i * Pn) / 2 + 4.65, e > 0 ? 1.12 : -6, e > 0 ? 6 : -1.12]);
    }
    Qi.updateMatrixWorld(!0);
  }
}
function Ps(i) {
  document.querySelector("#couple-bar:not([hidden]) .cb-exit")?.click();
  birthdayRequested = false;
  if (__bdayBar.isOpen()) leaveParty();
  if (!Rs.length || (Me && kt === i && $e.includes(i) && !uf())) return;
  if (!Me || (ci(i) === ci(kt) && (!$e.includes(kt) || Math.abs(wt.x - Jr(kt)) < 5.9))) return Zc(i);
  ($e.includes(kt) || Zc($e[ci(kt) + 1]), te && en(""));
  let t = Jr(i),
    e = { x: t + Math.sign(wt.x - t) * 4.61, z: 0 };
  if (((fn = ga(wt, e)), ($n = fn.length ? i : null), (Qc = !0), !$n)) {
    Kn("Walk towards the centre of the stairs.");
    return;
  }
  Kn("Walking to " + Yn[i] + "  \xB7  Move to take over");
}
function uf() {
  return $e.includes(kt) && Math.abs(wt.x) > 5.55 && Math.abs(wt.x) < Pn - 5.55;
}
function ff() {
  if(kt==="garden"){wt.y=elevation(wt.x,wt.z);if(!__peekFall)Nt.y=elevation(Nt.x,Nt.z);return}
  if (!$e.includes(kt)) return;
  ((wt.y = Vr(wt.x)), (Nt.y = Vr(Nt.x)));
  let i = kt;
  (Math.abs(wt.x) < 5.9 ? (i = "lounge") : Math.abs(wt.x) > Pn - 5.9 && (i = wt.x > 0 ? "landing" : "gaming"),
    kt !== i &&
      ((kt = i),
      (Me = dr[i]),
      (tt("where").textContent = Yn[i]),
      (tt("level").textContent = ["Basement", "Ground floor", "First floor"][ci(i) + 1])));
  let t = uf();
  if (
    ((tt("level").textContent = t ? "Staircase" : ["Basement", "Ground floor", "First floor"][ci(kt) + 1]),
    (tt("sit").hidden = t),
    $n && !fn.length)
  ) {
    let e = $n;
    (($n = null), ci(e) === ci(kt) && !t && !$e.includes(e) && Zc(e));
  }
}
function Vx() {
  let i = tt("shelf"),
    t = Zn.study;
  if (((i.hidden = kt !== "study" || !!Be || !!te), i.hidden)) return;
  let e = t.ready
    ? "Enter the lantern library"
    : t.unlock
      ? "Opening the passage\u2026"
      : "\u2665  Pull the red book";
  (i.textContent !== e && (i.textContent = e), (i.disabled = !!t.unlock && !t.ready));
}
tt("shelf").onclick = () => th(Me.actions.find((i) => i.key === "pull"));
function Zc(i) {
  if (!Rs.length) return;
  (Be && $r(),
    Me && en(""),
    ($n = null),
    Qi?.removeFromParent(),
    $e.includes(kt) || Me?.root.removeFromParent(),
    Kr.removeFromParent(),
    (Me = hf(i)),
    (kt = i),
    Ii.background.set(i==="garden"?0x94b2c4:2233366),
    $e.includes(i) ? (kx(), Ii.add(Qi), (pa = Yc)) : (Ii.add(Me.root), (pa = Me.blocks)),
    (cf = Bx()));
  let [t, e, n, s, r] = Me.spawn;
  ($e.includes(i) && (t += Jr(i)),
    wt.set(t, 0, e),
    Nt.set(t - (ie.aspect < 0.85 ? 1.34 : 1.95), 0, e - 0.13),
    Xe(Nt.x, Nt.z) || Nt.set(t - 1.19, 0, e),
    Xe(Nt.x, Nt.z) || Nt.set(t + 0.87, 0, e),
    Xe(Nt.x, Nt.z) || Nt.set(t, 0, e + 1),
    (Dn.root.rotation.y = -1.49),
    (wn.root.rotation.y = 1.44),
    (Ee = n),
    (Jn = r),
    (Ci = s),
    (fn = []),
    (ts = []),
    (We = {}),
    (Yr = Zr = 0),
    (tt("where").textContent = Yn[i]),
    (tt("level").textContent = ["Basement", "Ground floor", "First floor"][ci(i) + 1]),
    (tt("view").querySelector("span").textContent = i === "museum" ? "View photo" : "Explore"),
    Jc(tt("view").querySelector("i"), i === "museum" ? "photo" : "hand"),
    (tt("sit").hidden = !(Me.seat || i === "bedroom")),
    (tt("sit").querySelector("span").textContent = i === "bedroom" ? "Get cozy" : "Sit together"),
    es(
      i === "lounge" || i === "museum"
        ? pe.hello
        : {
            gaming: "You pick first. Purple or lavender?",
            landing: "Try the book with a heart. \u2661",
            study: "The one with a heart. \u2661",
            castle: "I saved your favourite for last.",
            garden: "Let’s stay here a little longer.",
            kitchen: "I stocked up on chocolate.",
          }[i] || "",
    ),
    ff(),
    Me.tick?.(0.01, li, null),
    nh(),
    Me.root.updateMatrixWorld(!0));
}
function th(i) {
  ($i(i.door ? "seat" : "paper", 0.4),
    (fn = []),
    (We = {}),
    i.fn(),
    ["fridge", "water", "lid"].includes(i.key) && eh(i.key),
    (i.key === "curtains" || i.key === "window") &&
      Kn(
        i.label().startsWith("Open")
          ? i.key === "window"
            ? "Window closed"
            : "Curtains drawn"
          : i.key === "window"
            ? "Window open"
            : "Curtains open",
      ));
}
function eh(i) {
  if ((Be && $r(), te && en(""), i === "secret")) {
    (Ln([57, 64, 69, 72]),
      wt.set(0.54, 0, -0.92),
      Nt.set(-0.64, 0, -0.84),
      (Ee = 0),
      (Ci = 3.91),
      (Jn = 0.169),
      (Dn.root.rotation.y = St),
      (fn = []),
      (ts = []));
    return;
  }
  if (i === "peek") {
    if (Zn.wc?.curtains) {
      Kn("The curtains are drawn. Open them from inside.");
      return;
    }
    Zc("wc");
    Zn.wc = Zn.wc || {};
    Zn.wc.lid = !0;
    wt.set(-2.24, 0.02, -1.772);
    Dn.root.rotation.y = St / 2;
    wn.root.visible = !1;
    te = "sit";
  }
  ((Be = {
    key: i,
    eye: zx[i],
    fov:
      ie.aspect < 0.85
        ? { water: 91, fridge: 68, gift: 88, sleep: 86, umbrella: 91 }[i] || 72
        : { gift: 26, fridge: 59, water: 48, lid: 49, peek: 76 }[i] || 52,
  }),
    (tt("peekframe").hidden = i !== "peek"),
    document.body.classList.add("closeup"),
    (tt("detail").hidden = !1));
  let t = tt("detailText");
  t.textContent =
    {
      gift: "Seven little dolls. The first gift I ever gave you. \u{1F49C}",
      fridge: Zn.kitchen?.fridge ? "Tap a treat to take it" : "See you at midnight.",
      water: Zn.bath?.bath ? "A warm bath with rose petals" : "Draining the tub",
      lid: "The little room",
      sleep: "Goodnight, " + pe.to + ". I\u2019ll see you in the morning. \u2661",
      peek: "Aryan\u2019s view from the garden",
      umbrella: "Heaven Official\u2019s Blessing",
      wish: "Make a wish, my love.",
    }[i] || "";
  function e(n, s) {
    let r = document.createElement("button");
    ((r.textContent = n), (r.onclick = s), t.append(r));
  }
  if(i==="christmas"){Be.scene=Zn.lounge.christmas(Be);tt("detail").hidden=true;}
  if(Object.hasOwn(titles,i)){
    t.textContent=titles[i];
    if(i==="ride"){
      tt("detail").hidden=true;
      Be.scene=ride({actors:couple,root:Me.root,tools:{...lifeTools,Qt},stick:()=>[Yr,Zr],reset:()=>gf(),
        guest:net.guest,online:net.online,send:id=>broadcast("perform",id),exit:$r,canWalk:Xe,
        sound:$i,horse:net.online?0:preferredHorse});
    }else Be.scene=activity(i,{actors:couple,tools:lifeTools,detail:Be,root:Me.root,button:e,notify:Kn,chime:Ln,wish:gameUI.wish,send:id=>broadcast("perform",id)});
    Be.scene.pose(0,li,Be,ie.aspect<.85);
    broadcast("moment",i);
  }
  if(i==="cook" || i==="embrace"){
    Zn.kitchen.meals.show(t,e,i==="embrace");
    if(i==="embrace")Be.scene=kitchenHug([Dn,wn],Zn.kitchen.meals);
  }
  (i === "fridge" &&
    Zn.kitchen.fridge &&
    e("Pick a treat", () => {
      ($r(), Is("snack"));
    }),
    i==="fridge" && e("BTS player",()=>{Zn.kitchen.fridge=false;$r();Is("magnet")}),
    i==="fridge" && Zn.kitchen.fridge && e("Close fridge",()=>{Zn.kitchen.fridge=false;$r()}),
    i === "lid" &&
      e(Zn.wc?.using ? "Stand up" : "Use toilet", () => {
        ($r(), window.__OUR_HOUSE_TOILET__?.());
      }),
    i === "umbrella" && e("Make a wish", () => Is("blessing")),
    i==="sleep" && ((Be.scene=bedtime({actors:[Dn,wn],room:Zn.bedroom,pics:Rs,film:pe.video,button:e,bar:t,notify:Kn})),Ln([72,69,64,60])),
    i === "gift" && Ln([60, 64, 67, 72, 76, 79, 84]),
    (fn = []),
    (ts = []),
    (We = {}));
}
var __peekFall = null;
function stepPeekFall(dt) {
  let pf = __peekFall;
  if (!pf) return;
  if (kt !== "garden") {
    __peekFall = null;
    wn.root.rotation.x = 0;
    wn.root.rotation.z = 0;
    if (window.__PEEK_LADDER__) window.__PEEK_LADDER__.rotation.z = 0;
    return;
  }
  pf.t += dt;
  let t = pf.t,
    lad = window.__PEEK_LADDER__,
    wx = 4.264,
    porchY = 0.47,
    grassY = elevation(wx, 10.05),
    limbs = wn.rig?.limbs || [];
  if (t < 0.72) {
    // Caught clinging to the top of the ladder right at the Little Window!
    Nt.set(wx, porchY + 1.15, 11.34);
    wn.root.rotation.set(0.08, 0, Math.sin(t * 24) * 0.08);
    if (lad) lad.rotation.z = Math.sin(t * 20) * 0.04;
    for (let l of limbs) {
      l.arm.rotation.x = -2.35;
      l.arm.rotation.z = l.s * 0.25;
      l.elbow.rotation.x = -0.35;
    }
    if (wn.rig?.head) wn.rig.head.rotation.y = Math.sin(t * 8) * 0.65;
  } else if (t < 1.42) {
    // Slipping and tumbling backwards off the ladder onto the grass!
    let p = (t - 0.72) / 0.7;
    let startY = porchY + 1.15;
    Nt.set(wx, startY * (1 - p * p) + grassY * (p * p), 11.34 - p * 1.29);
    wn.root.rotation.set(-p * (St / 2), 0, Math.sin(t * 18) * 0.14);
    if (lad) lad.rotation.z = Math.sin(p * St * 2) * 0.14;
    for (let l of limbs) {
      l.arm.rotation.x = -1.6 + Math.sin(t * 28 + l.s) * 0.9;
      l.arm.rotation.z = l.s * 0.55;
      l.hip.rotation.x = -0.45 + Math.cos(t * 26 + l.s) * 0.5;
    }
  } else if (t < 2.85) {
    // Flat on the grass with a tiny bounce and dazed wobble
    let d = t - 1.42;
    if (!pf.hit) {
      pf.hit = !0;
      $i("seat", 0.78, 0.74);
      Ln([60, 55, 50]);
      es("Owww! The ladder slipped!!");
    }
    let bounce = d < 0.28 ? Math.sin((d / 0.28) * St) * 0.16 : 0;
    Nt.set(wx, grassY + 0.14 + bounce, 10.05);
    wn.root.rotation.set(-St / 2, 0, Math.sin(d * 6) * 0.04);
    if (lad) lad.rotation.z = Math.sin(d * 9) * Math.max(0, 0.08 - d * 0.05);
    for (let l of limbs) {
      l.arm.rotation.x = -0.5 + Math.sin(d * 5 + l.s) * 0.18;
      l.arm.rotation.z = l.s * 0.65;
      l.hip.rotation.x = -0.15;
    }
    if (wn.rig?.head) wn.rig.head.rotation.z = Math.sin(d * 8) * 0.22;
  } else if (t < 3.6) {
    // Getting back up sheepishly
    let p = (t - 2.85) / 0.75;
    if (!pf.up) {
      pf.up = !0;
      es("I was just checking the window hinge...");
    }
    let s = p * p * (3 - 2 * p);
    Nt.set(wx, grassY + 0.14 * (1 - s), 10.05);
    wn.root.rotation.set(-(1 - s) * (St / 2), 0, 0);
    if (lad) lad.rotation.z = 0;
  } else {
    Nt.set(wx, grassY, 10.05);
    wn.root.rotation.set(0, St, 0);
    if (lad) lad.rotation.z = 0;
    __peekFall = null;
  }
}
function $r() {
  let i = Be?.key;
  if(Object.hasOwn(titles,i))broadcast("exit",i);
  (Be?.scene?.stop(),
    (Be = null),
    (ie.near=.06),
    (tt("detail").hidden = !0),
    (tt("peekframe").hidden = !0),
    document.body.classList.remove("closeup", "sleep"),
    (ie.fov = 51),
    ie.updateProjectionMatrix(),
    (wn.root.visible = !0));
  if (i === "peek") {
    te = "";
    wt.y = 0;
    Zc("garden");
    let wx = 4.264;
    wt.set(3.15, elevation(3.15, 7.9), 7.9);
    Dn.root.rotation.y = Math.atan2(wx - wt.x, 11.34 - wt.z);
    Nt.set(wx, 0.47 + 1.15, 11.34);
    wn.root.rotation.set(0.08, 0, 0);
    Ee = Math.atan2(wx - wt.x, 11.34 - wt.z) + St;
    Jn = 0.14;
    Ci = 3.1;
    __peekFall = { t: 0, hit: !1, up: !1 };
    es("Uh oh... busted!!");
  }
}
tt("exitDetail").onclick = $r;
tt("map").onclick = () => Is("map");
function nh() {
  if (atTable()) {
    stage.camera(ie, frameDelta);
    return;
  }
  if (Be) {
    ie.near=Be.near||.06;
    let [d, f, _, y, m, p] = Be.eye;
    ((ie.fov = Math.max(
      Be.key === "gift" ? 24 : Be.fov || 52,
      (2 *
        Math.atan(
          { gift: 0.55, fridge: 0.345, water: 0.57, umbrella: 0.54, sleep: 0.12, lid: 0.31 }[Be.key] /
            ie.aspect || 0,
        ) *
        180) /
        St,
    )),
      ie.updateProjectionMatrix(),
      ie.position.set(d, f, _),
      ie.lookAt(y, m, p),
      ie.updateMatrixWorld(),
      (Be.key === "peek"
        ? ((Dn.root.visible = !0), (wn.root.visible = !1))
        : (Dn.root.visible = wn.root.visible = !!Be.scene && Be.key !== "christmas")),
      (tt("tag").hidden = !0));
    return;
  }
  let i = ie.aspect < 0.85,
    t = kt === "castle" && !te ? 70 : te === "sit" ? (i ? 81 : 62) : i ? 68 : ie.aspect < 1.25 ? 58 : 51;
  t !== ie.fov && ((ie.fov = t), ie.updateProjectionMatrix());
  let e = te ? 0 + (wt.x + Nt.x) / 2 : wt.x,
    n = wt.z;
  if(i && !te && kt==="garden"){
    const side=Ri(((Nt.x-wt.x)*Math.cos(Ee)-(Nt.z-wt.z)*Math.sin(Ee))*.5,-1,1);
    e+=side*Math.cos(Ee);
    n-=side*Math.sin(Ee);
  }else if(i && !te){
    e-=.485*Math.cos(Ee);
    n+=.485*Math.sin(Ee);
  }
  let s = Ci * (i ? 1.23 : 1),
    r = Math.sin(Ee),
    o = Math.cos(Ee);
  for (let d = 0.22; d < s; d += 0.07) {
    let f = e + d * r,
      _ = n + d * o;
    if (
      $e.includes(kt)
        ? Math.abs(f) > Pn + 5.67 ||
          Math.abs(_) > 5.57 ||
          (Math.abs(f) > 5.78 && Math.abs(f) < Pn - 5.78 && Math.abs(_) > 1.77) ||
          Math.abs(Vr(f) - wt.y) > 1.78
        : kt === "museum"
          ? f < -7.82 || f > 7.82 || _ < -7.82 || _ > 9.82 || (Math.abs(f) < 3 && Math.abs(_) < 0.62)
          : kt==="garden" ? (_>11.55 && _<18.1 && f>-.94 && f<10.74) : Math.abs(f) > Me.w - 0.222 || Math.abs(_) > Me.d - 0.222
    ) {
      s = d - 0.12;
      break;
    }
  }
  let a = kt === "garden" ? (te==="sit"?1.84:2.01) : te === "sit" ? 2.46 : kt === "museum" ? 2.12 : kt === "castle" ? 2.04 : 2.27;
  s < 2.7 && (a = 1.64 + (0.48 * s) / 2.7);
  let l = $e.includes(kt) ? Vr(e + r * s) - wt.y : kt==="garden"? elevation(e+r*s,n+o*s)-wt.y:0;
  (ie.position.set(e + r * s, a + wt.y + l * 0.76, n + o * s),
    (ie.rotation.order = "YXZ"),
    ie.rotation.set(-Jn - Math.atan2(l * 0.76, s), Ee, 0, "YXZ"),
    ie.updateMatrixWorld(),
    (Dn.root.visible = Le(ie.position, wt) > 1.28),
    (wn.root.visible = Le(ie.position, Nt) > 1.02));
  let c = new V(Nt.x, Nt.y + (te === "sit" ? 1.63 : 2.02), Nt.z).project(ie);
  tt("tag").hidden =
    !wn.root.visible || c.z > 1 || Math.abs(c.x) > 0.92 || Math.abs(c.y) > 0.79 || ih(ie.position, Nt);
  let u = ((c.x + 1) * innerWidth) / 2,
    h = Math.min(118, innerWidth * 0.25 + 4);
  ((tt("tag").style.left = Ri(u, 46, innerWidth - 46) + "px"),
    (tt("speech").style.marginLeft = Ri(u, h, innerWidth - h) - Ri(u, 46, innerWidth - 46) + "px"),
    (tt("tag").style.top = (1 - c.y) * 50 + "%"));
}
function ih(i, t) {
  if (kt !== "museum") return !1;
  let e = Le(i, t) * 5;
  for (let n = 0; n < e; n++)
    if (Math.abs(i.x + ((t.x - i.x) * n) / e) < 2.82 && Math.abs(i.z + ((t.z - i.z) * n) / e) < 0.407)
      return !0;
  return !1;
}
function Hx() {
  if (te === "sit") return 9;
  let i = 1 / 0,
    t = 0;
  for (let e of mr.hits) {
    let n = e.getWorldPosition(new V());
    if (ih(ie.position, n)) continue;
    let s = n.clone().project(ie);
    if (s.z > 1) continue;
    let r = Le(wt, n) * 0.07 + Math.hypot(s.x, s.y * 0.55);
    r < i && ((t = e.userData.id), (i = r));
  }
  return t;
}
var Hc = 0,
  li = 0,
  Gc = 0;
let frameDelta = 0;
function df(i) {
  if ((requestAnimationFrame(df), document.hidden || i - Hc < (is.cpu ? 32 : 13))) return;
  let t = Ri((i - Hc) * 0.001, 0.001, 0.09);
  if (((Hc = i), document.querySelector("dialog[open]"))) {
    We = {};
    return;
  }
  frameDelta = t;
  ((li += t), Vx());
  let e = Yr + (We.d || We.arrowright ? 1 : 0) - (We.a || We.arrowleft ? 1 : 0),
    n = Zr + (We.s || We.arrowdown ? 1 : 0) - (We.w || We.arrowup ? 1 : 0),
    s = 0,
    r = 0;
  if ((e || n) && birthdayRequested) birthdayRequested = false;
  if (birthdayRequested && !$n && kt === "lounge" && !uf()) approachTable();
  if (arriving) [s, r] = partyWalk(t);
  else if (atTable()) {
    __bdayCtrl.step(t, Zn.lounge);
    __bdayBar.advance(__bdayCtrl.actionTime);
    stage.block(t);
  } else if (!te && !Be && !window.__OUR_HOUSE_MOMENTS__?.getMode()) {
    if (e || n) {
      (($n = null), (fn = []));
      let a = (t * (We.shift || gameUI.sprint ? 4.6 : 2.55)) / Math.max(1, Math.hypot(e, n));
      s = qc(Dn.root, (Math.cos(Ee) * e + Math.sin(Ee) * n) * a, (-Math.sin(Ee) * e + Math.cos(Ee) * n) * a, t);
    } else s = Qu(Dn.root, fn, gameUI.sprint ? 4.6 : 2.56, t);
    if ($n && Qc && fn.length) {
      let l = fn.at(-1).x > wt.x ? -St / 2 : St / 2;
      ((Ee += Math.atan2(Math.sin(l - Ee), Math.cos(l - Ee)) * (1 - Math.exp(-t * 4))),
        (Jn += (0.215 - Jn) * (1 - Math.exp(-t * 4))));
    }
    if (!net.online && ((Gc -= t), s > 0.01 || ts.length || Le(wt, Nt) > 3.1)) {
      if (Gc <= 0) {
        Gc = 0.24;
        let a = {
          x: wt.x - 1.18 * Math.cos(Ee) - 0.39 * Math.sin(Ee),
          z: wt.z + 1.18 * Math.sin(Ee) - 0.39 * Math.cos(Ee),
        };
        // The narrow stairs need two lanes. Follow beside the player instead
        // of falling back to their exact line of sight at a railing.
        if (uf()) {
          a.z = wt.z > 0.1 ? -0.76 : 0.76;
          a.x = wt.x - 0.16 * Math.sin(Ee);
        }
        if (!Xe(a.x, a.z)) a = { x: wt.x, z: wt.z };
        ts = Le(Nt, a) > 0.26 ? ga(Nt, a) : [];
      }
      (Le(wt, Nt) > 0.85 || Le(ts.at(-1) || Nt, wt) > 0.86) &&
        (r = Qu(wn.root, ts, Ri(Le(wt, Nt) * 1.6, 1.92, 3.8), t));
    }
    if (!net.online && Le(wt, Nt) < 0.62) {
      let a = Nt.x - wt.x,
        l = Nt.z - wt.z,
        c = Math.hypot(a, l) || 1;
      qc(wn.root, (a / c) * t * 2, (l / c) * t * 2, t);
    }
  }
  if(kt==="garden"){
    const label=area(wt.x,wt.z);
    if(tt("where").textContent!==label)tt("where").textContent=label;
    if(gardenWalk===fn&&fn.length){
      const target=fn.length>8?Math.atan2(wt.x-pathX(8.95),wt.z-8.95):0;
      Ee+=Math.atan2(Math.sin(target-Ee),Math.cos(target-Ee))*(1-Math.exp(-3.4*t));
    }else gardenWalk=null;
  }
  updateLife(t,s);
  const other=net.remote, apart=net.online&&other?.room!==kt;
  if(!Be&&!te&&(!busy()||uf()||$n))net.update(kt,Dn.root,s);
  if(net.online&&!apart&&!te&&!Be&&!atTable()&&!arriving){
    const k=Le(Nt,other)>4?1:1-Math.exp(-17*t);
    Nt.x+=(other.x-Nt.x)*k;Nt.z+=(other.z-Nt.z)*k;
    da(wn.root,other.yaw,t);r=other.speed;
  }
  let o = te;
  if (qr) {
    let a = qr,
      l = Math.min(1, (a.age += t) / a.duration),
      c = l * l * (3 - 2 * l);
    (wt.lerpVectors(a.a, a.goalA, c),
      Nt.lerpVectors(a.b, a.goalB, c),
      (s = (Le(a.a, a.goalA) * 6 * l * (1 - l)) / a.duration),
      (r = (Le(a.b, a.goalB) * 6 * l * (1 - l)) / a.duration),
      da(wn.root, Math.atan2(wt.x - Nt.x, wt.z - Nt.z), t),
      l < 0.79 && (o = ""),
      l >= 1 && (qr = null));
  }
  if (
    (!__bdayBar.isOpen() &&
      !window.__OUR_HOUSE_MOMENTS__?.getMode() &&
      !__peekFall &&
      !Be &&
      !r && !net.online &&
      te !== "sit" &&
      da(wn.root, Math.atan2(wt.x - Nt.x, wt.z - Nt.z), t),
    (te === "dance" || te === "hug") && da(Dn.root, Math.atan2(Nt.x - wt.x, Nt.z - wt.z), t),
    ff(),
    qu(t, s),
    Dn.pose(li, t, s, o),
    wn.pose(li, t, r, o),
    stepPeekFall(t),
    (net.guest?walkHim:walkHer)(t, s, $e.includes(kt), o || atTable()),
    (net.guest?walkHer:walkHim)(t, r, $e.includes(kt), o || atTable()),
    duet.update(t, qr ? "" : o),
    magnet.update(t),
    pantry.update(t,!!(te || Be || __bdayBar.isOpen() || window.__OUR_HOUSE_MOMENTS__?.getMode())),
    Be)
  )
    Me.tick?.(t, li, null);
  else if ((Me.tick?.(t, li, wt), !__bdayBar.isOpen() && !te && s > 0)) {
    let a = Me.doors?.find((l) => Le(l.pos, wt) < 0.63);
    if (a) {
      Ps(a.name);
      return;
    }
  }
  Be?.scene?.pose(t,li,Be,ie.aspect<.85);
  const restoreLeaps=applyLeaps(t);
  (nh(),
    apart && !Be && !te && (wn.root.visible=false,tt("tag").hidden=true),
    kt === "museum" && (mr.flicker(li, ie), (ie.position.z < 1 || te === "sit") && lf(li - $c)),
    kt !== "bath" &&
      window.__OUR_HOUSE_MOMENTS__?.getMode() &&
      ((window.__OUR_HOUSE_MOMENT_POSE__ = ""), setShowerSound(!1), window.__OUR_HOUSE_MOMENTS__?.hide()),
    kt !== "lounge" &&
      window.__OUR_HOUSE_BIRTHDAY__?.isOpen() &&
      ((window.__OUR_HOUSE_MOMENT_POSE__ = ""), window.__OUR_HOUSE_BIRTHDAY__?.hide()),
    window.__OUR_HOUSE_BIRTHDAY__?.syncProps(),
    atTable() && stage.pose(),
    !__bdayBar.isOpen() &&
      window.__OUR_HOUSE_MINIMAP__?.update({
        room: kt,
        floor: ci(kt),
        onStairs: uf(),
        you: wt,
        him: Nt, apart,
        yaw: Ee,
        centerX: $e.includes(kt) ? Jr(kt) : 0,
        halfW: Me?.w || 5.9,
        halfD: Me?.d || 5.8,
        layout: Me,
        linked: dr,
        path: fn,
        span: Pn,
      }),
    window.__OUR_HOUSE_MIRRORS__?.render(is, Ii, ie),
    is.render(Ii, ie));
  restoreLeaps();
}
var pf;
function _r(i) {
  if (i === 9 && !pe.video) {
    if (te !== "sit") {
      en("sit");
      return;
    }
    ((i = [0, 4, 3, 2, 1, 5, 7, 8, 6][Math.floor((li - $c) / 6) % 9]),
      (pf = setInterval(() => {
        let e = [0, 4, 3, 2, 1, 5, 7, 8, 6];
        _r(e[(e.indexOf(gr) + 1) % 9]);
      }, 4300)));
  }
  ($i("paper", 0.61, 0.95 + Math.random() * 0.11), (gr = i));
  let t = i === 9;
  ((tt("large").hidden = t),
    (tt("movie").hidden = !t),
    t
      ? (De.pause(),
        (tt("movie").src = pe.video),
        (tt("movie").currentTime = De.currentTime),
        tt("movie")
          .play()
          .catch(() => {}))
      : ((tt("large").src = pe.pics[i]), tt("movie").pause()),
    (tt("caption").textContent = t ? "Our film" : pe.captions[i]),
    (tt("counter").textContent = t ? "" : i + 1 + " / 9"),
    (tt("prev").hidden = tt("next").hidden = t),
    tt("viewer").open || tt("viewer").showModal());
}
tt("viewer").onclose = () => {
  (clearInterval(pf),
    gr === 9 && ((De.currentTime = tt("movie").currentTime), tt("movie").pause(), te === "sit" && Kc()));
};
tt("prev").onclick = () => _r((gr + 8) % 9);
tt("next").onclick = () => _r((gr + 1) % 9);
tt("view").onclick = () => (kt === "museum" ? _r(Hx()) : Is("explore"));
tt("sit").onclick = () => kt==="garden"&&te!=="sit"&&area(wt.x,wt.z)==="Wisteria Garden"
  ? sitGarden(true) : en(te === "sit" ? "" : "sit");
tt("dance").onclick = () => en(te === "dance" ? "" : "dance");
tt("hug").onclick = () => en(te === "hug" ? "" : "hug");
tt("effects").onclick = () => {
  let i = Yu();
  setMomentsMuted(!i);
  (Jc(tt("effects"), i ? "sound" : "mute"),
    (tt("effects").title = i ? "Mute effects" : "Enable effects"),
    tt("effects").setAttribute("aria-label", tt("effects").title));
};
tt("home").onclick = jc;
tt("help").onclick = () => tt("guide").showModal();
tt("back").onclick = () => tt("guide").close();
for (let i of document.querySelectorAll("dialog"))
  ((i.querySelector(".close").onclick = () => i.close()),
    (i.onclick = (t) => {
      t.target === i &&
        (i.id === "viewer" ||
          t.clientX < i.offsetLeft ||
          t.clientX > i.offsetLeft + i.offsetWidth ||
          t.clientY < i.offsetTop ||
          t.clientY > i.offsetTop + i.offsetHeight) &&
        i.close();
    }));
let preferredHorse=0;
const destinations={christmas:"lounge",wisteria:"garden",ride:"garden",stars:"garden",balcony:"garden",feed:"kitchen"};
let receiving=false, pendingMoment="", idle=0, surprise=null;
function broadcast(name,id){
  if(!receiving)net.action(name,{id,room:kt});
}
function busy(){
  return __bdayBar.isOpen() || window.__OUR_HOUSE_MOMENTS__?.getMode() || arriving || uf() || $n;
}
function setWeather(id){
  climate.set(id);
  broadcast("weather",climate.mode);
  Kn("Weather · "+climate.mode);
}
function visitRoom(id){
  if(Object.hasOwn(Yn,id) && id!==kt)Ps(id);
}
const __GIFT_EXPS__ = new Set(["moon","asciiPortrait","heartMachine","snowGlobe","aquarium","newspaper","redThread","mangoFactory","bouquetBuilder","treasury"]);
function playMoment(id){
  if(id==="bouquet"){
    openAsciiBouquet({ recipient: pe.to || "My Love" });
    return;
  }
  if(id==="languageOfLove"){
    openLanguageOfLove({ recipient: pe.to || "My Love" });
    return;
  }
  if(id==="butterflyEffect"){
    openButterflyEffect();
    return;
  }
  if(__GIFT_EXPS__.has(id)){
    openGiftExperience(id, { onOpenAsciiBouquet: () => openAsciiBouquet({ recipient: pe.to || "My Love" }) });
    return;
  }
  if(id!=="christmas"&&id!=="wisteria"&&!Object.hasOwn(titles,id))return;
  const room=destinations[id];
  if(room&&room!==kt){
    visitRoom(room);
    if(kt!==room){pendingMoment=$n?id:"";return}
  }
  if(busy())return Kn("Finish walking first");
  if(id==="christmas")return eh(id);
  if(id==="wisteria")return walkToWisteria();
  if(net.online&&net.remote?.room!==kt)return Kn("Meet in "+Yn[kt]+" to play together");
  eh(id);
}
const net=together({
 notify:Kn,
 change(connected,guest){
   if(Be)$r();
   if(te)en("");
   if(__bdayBar.isOpen())leaveParty();
   if(guest){
     [Dn,wn]=[wn,Dn];[wt,Nt]=[Nt,wt];
     tt("name").textContent=connected?pe.to:pe.from;
   }
   ts=[];fn=[];$n=null;pendingMoment="";idle=0;
   if(!connected)Kn("Back to single player");
   else if(!guest)broadcast("weather",climate.mode);
 },
 message({name,id,room}){
   if(typeof id!=="string")return;
   receiving=true;
   try{
     if(name==="weather"){setWeather(id);return}
     if(room!==kt||busy())return;
     if(name==="jump" && !Be && !te)airtime[1]=.66;
     if(name==="exit" &&Be?.key===id&&Object.hasOwn(titles,id))$r();
     if(name==="perform"&&Be?.scene?.perform&&Object.hasOwn(titles,Be.key))Be.scene.perform(id);
     if(Be||document.querySelector("dialog[open]"))return;
     if(name==="moment"&&Object.hasOwn(titles,id)&&(!destinations[id]||destinations[id]===kt))eh(id);
     if(name==="pose"&&id==="arbor"&&kt==="garden")sitGarden(true);
     if(name==="pose"&&["hug","dance","sit",""].includes(id)&&(!id?te:true)&& (id!=="sit"||Me.seat))en(id);
   }finally{receiving=false}
 }
});
const gameUI=controls({net,climate,load:fr,save:ha,room:()=>Yn[kt],visit:visitRoom,run:playMoment,weatherChange:setWeather,
 actions:local=>local?(Me?.actions||[]).filter(a=>!a.door).map(a=>[a.label(),()=>th(a)]):
 Object.entries(destinations).map(([id,room])=>[id==="christmas"?"Christmas tree · 19 gifts":id==="wisteria"?"Walk to Wisteria Garden":titles[id]+" · "+Yn[room],()=>playMoment(id)])
});
function updateLife(dt,speed){
  climate.tick(li,un,ur,kt==="lounge"&&!Zn.lounge?.fireOff);
  if(pendingMoment&&!$n){
    const id=pendingMoment;pendingMoment="";
    if(kt===destinations[id])playMoment(id);
  }
  if(surprise){
    if((surprise.id==="kiss"?Be?.key:te)!==surprise.id)surprise=null;
    else if(li>surprise.end){surprise.id==="kiss"?$r():en("");surprise=null}
    return;
  }
  if(net.online||!gameUI.surprises||speed||te||Be||busy()||fn.length||Le(wt,Nt)>2||!["lounge","bedroom","garden","kitchen"].includes(kt)){idle=0;return}
  idle+=dt;
  if(idle>55){
    idle=0;
    const id=Math.random()<.5?"kiss":"hug";
    surprise={id,end:li+4.1};
    if(id==="kiss")eh(id);else en(id);
  }
}
const fsRoot = document.documentElement;
const fsRequest = () => (fsRoot.requestFullscreen || fsRoot.webkitRequestFullscreen)?.call(fsRoot, { navigationUI: "hide" });
const fsExit = () => (document.exitFullscreen || document.webkitExitFullscreen)?.call(document);
const fsActive = () => !!(document.fullscreenElement || document.webkitFullscreenElement);
const fsSupported = !!(document.fullscreenEnabled || document.webkitFullscreenEnabled || fsRoot.requestFullscreen || fsRoot.webkitRequestFullscreen);
if (!fsSupported) tt("full").hidden = !0;
const syncFsState = () => {
  const on = fsActive();
  tt("full").setAttribute("aria-pressed", String(on));
  tt("full").title = on ? "Exit fullscreen" : "Fullscreen";
  tt("full").setAttribute("aria-label", on ? "Exit fullscreen" : "Fullscreen");
  if (!on) screen.orientation?.unlock?.();
};
document.addEventListener("fullscreenchange", syncFsState);
document.addEventListener("webkitfullscreenchange", syncFsState);
window.__enterFullscreen__ = () => {
  if (!fsSupported || fsActive()) return;
  Promise.resolve(fsRequest()).then(() => {
    if (window.matchMedia("(pointer: coarse)").matches) {
      screen.orientation?.lock?.("landscape")?.catch(() => {});
    }
  }).catch(() => {});
};
tt("full").onclick = () => {
  if (fsActive()) {
    Promise.resolve(fsExit()).catch(() => {});
  } else {
    Promise.resolve(fsRequest())
      .then(() => {
        if (window.matchMedia("(pointer: coarse)").matches) {
          screen.orientation?.lock?.("landscape")?.catch(() => {});
        }
      })
      .catch(() => Kn("Fullscreen is unavailable in this window."));
  }
};
const jumpButton=document.createElement("button"),airtime=[0,0];
jumpButton.id="playerJump";jumpButton.textContent="Jump";jumpButton.hidden=true;
document.body.append(jumpButton);
function canLeap(){return !Be&&!te&&!busy()&&!document.querySelector('dialog[open]')}
jumpButton.onclick=()=>{
 if(canLeap()&&!airtime[0]){airtime[0]=.66;broadcast("jump","hop")}
}
function applyLeaps(dt){
 jumpButton.hidden=!canLeap()
 const restore=[]
 for(const [i,actor] of [Dn,wn].entries()){
   if(jumpButton.hidden)airtime[i]=0
   if(!airtime[i])continue
   airtime[i]=Math.max(0,airtime[i]-dt)
   const h=lift(airtime[i],.66),pos=actor.root.position,y=pos.y
   pos.y+=.76*h
   restore.push(()=>pos.y=y)
   for(const l of actor.rig.limbs){
     const hip=l.hip.rotation.x,knee=l.knee.rotation.x
     l.hip.rotation.x-=h*(.62+.12*l.s);l.knee.rotation.x+=h*1.02
     restore.push(()=>{l.hip.rotation.x=hip;l.knee.rotation.x=knee})
   }
   if(!airtime[i])$i("foot",.35,.9)
 }
 return ()=>restore.forEach(f=>f())
}
addEventListener("keydown", (i) => {
 if(i.code==="Space"&&canLeap()&&!i.target.matches?.("input,textarea,select,[contenteditable]")){
   i.preventDefault();if(!i.repeat)jumpButton.click();return
 }

  let t = i.key.toLowerCase();
  if (document.querySelector("dialog[open]")) {
    tt("viewer").open &&
      gr !== 9 &&
      (t === "arrowleft" && tt("prev").click(), t === "arrowright" && tt("next").click());
    return;
  }
  if (!(i.ctrlKey || i.metaKey || i.altKey)) {
    if (window.__OUR_HOUSE_MOMENTS__?.getMode() && t === "escape") {
      document.querySelector("#couple-bar .cb-exit")?.click();
      return;
    }
    if (__bdayBar.isOpen()) {
      if (t === "escape") leaveParty();
      return;
    }
    if (Be) {
      (t === "escape" || t === "e") && $r();
      return;
    }
    (t === "m" && Is("map"),
      ["arrowup", "arrowdown", "arrowright", "arrowleft", "a", "s", "w", "d", "shift"].includes(t) &&
        (i.preventDefault(), te && t !== "shift" && en(""), (We[t] = !0)),
      !i.repeat &&
        (t === "h" && tt("hug").click(),
        t === "e" && tt("view").click(),
        t === "f" && !tt("sit").hidden && tt("sit").click(),
        t === "g" && tt("dance").click(),
        t === "home" && jc(),
        t === "escape" && te && en(""),
        t === "?" && tt("help").click()));
  }
});
addEventListener("keyup", (i) => delete We[i.key.toLowerCase()]);
addEventListener("blur", () => {
  ((We = {}), gf());
});
bindLook(Pi, {
  canLook: () => (!Be || Be.key==="fridge") && !document.querySelector("dialog[open]"),
  turn(dx, dy) {
    gardenWalk=null;
    Qc = false;
    if(Be)return;
    if (atTable()) stage.orbit(dx, dy);
    else {
      Ee -= dx * 0.0065;
      Jn = Ri(Jn - dy * 0.0045, -0.46, 0.78);
    }
  },
  zoom(delta) {
    if (atTable()) stage.zoom(delta);
    else Ci = Ri(Ci + delta * 0.003, 1.65, 6.4);
  },
  tap(i) {
    if(Be?.key==="fridge"){
      if(Zn.kitchen.fridge){
        fa.setFromCamera(new Dt(i.clientX/innerWidth*2-1,1-i.clientY/innerHeight*2),ie);
        pantry.pick(fa.intersectObject(Me.root,true));
      }else{
        fa.setFromCamera(new Dt(i.clientX/innerWidth*2-1,1-i.clientY/innerHeight*2),ie);
        let target=fa.intersectObject(Me.root,true)[0]?.object;
        while(target&&!target.userData.action)target=target.parent;
        const action=target?.userData.action;
        if(action?.key==="magnet"||action?.key==="record"){$r();th(action)}
      }
      return;
    }
    if (__bdayBar.isOpen()) return;
    birthdayRequested = false;
    if (
      (fa.setFromCamera(new Dt((i.clientX / innerWidth) * 2 - 1, 1 - (i.clientY / innerHeight) * 2), ie),
      kt !== "museum")
    ) {
      let n = fa.intersectObject($e.includes(kt) ? Qi : Me.root, !0);
      for (let s of n) {
        let r = s.object,
          o = !0,
          a;
        for (; r; ) (r.visible || (o = !1), !a && r.userData.action && (a = r.userData.action), (r = r.parent));
        if (!(!o || (s.object.material.transparent && !a))) {
          if ($e.includes(kt) && Math.abs(s.point.x - Jr(kt)) > 5.82) {
            (te && en(""),
              ($n = null),
              (fn = ga(wt, { x: Ri(s.point.x, -Pn - 5, Pn + 5), z: Ri(s.point.z, -0.98, 0.98) })));
            return;
          }
          if (s.object.userData.meadow) {
            if(Xe(s.point.x,s.point.z)){
              $n=null;
              if(te)en("");
              fn=ga(wt,s.point);
            }
            return;
          }
          if (a) {
            th(a);
            return;
          }
          if (!s.object.material.transparent) break;
        }
      }
    }
    let t = kt === "museum" && fa.intersectObjects(mr.hits, !1).find((n) => !ih(ie.position, n.point));
    if (t) {
      t.object.parent.position.z === -3.71 ? en("sit") : _r(t.object.userData.id);
      return;
    }
    let e = fa.ray.intersectPlane(new zn(new V(0, 1, 0), -wt.y), new V());
    e && Xe(e.x, e.z) && (($n = null), te && en(""), (fn = ga(wt, e)));
  },
});
var ns = tt("joystick");
let stickId=null;
function mf(i) {
  if (i.pointerId!==stickId || !ns.hasPointerCapture(i.pointerId)) return;
  let t = ns.getBoundingClientRect(),
    e = i.clientX - t.x - t.width / 2,
    n = i.clientY - t.y - t.height / 2,
    s = Math.max(30, Math.hypot(e, n));
  ((Yr = e / s),
    (Zr = n / s),
    (ns.firstElementChild.style.transform = "translate(" + Yr * 30 + "px," + Zr * 30 + "px)"));
}
function gf(event) {
  if(event?.pointerId!=null && event.pointerId!==stickId)return;
  stickId=null;
  ((Yr = Zr = 0), (ns.firstElementChild.style.transform = ""));
}
ns.onpointerdown = (i) => {
  if(stickId!==null)return;
  i.preventDefault();stickId=i.pointerId;
  (te && en(""), ns.setPointerCapture(i.pointerId), mf(i));
};
ns.onpointermove = mf;
window.addEventListener("blur",()=>gf());
ns.onlostpointercapture = gf;
var Cs,
  tf,
  Wc = 0;
tt("music").onclick = async () => {
  if(!Wr)magnet.pause();
  try {
    if ((Cs ?? (Cs = new AudioContext()), (Wr = !Wr), Wr)) {
      await Cs.resume();
      let i = () => {
        let e = [
          [48, 55, 64, 67, 71, 72, 67, 64],
          [45, 52, 60, 64, 69, 71, 64, 60],
          [41, 48, 57, 60, 64, 67, 60, 57],
          [43, 50, 59, 62, 69, 67, 62, 59],
        ][Math.floor(Wc / 8) % 4][Wc % 8];
        for (let n = 1; n <= 2; n++) {
          let s = Cs.createOscillator(),
            r = Cs.createGain(),
            o = Cs.currentTime;
          ((s.frequency.value = 440 * 2 ** ((e - 69) / 12) * n),
            r.gain.setValueAtTime(0, o),
            r.gain.linearRampToValueAtTime(n === 1 ? 0.048 : 0.008, o + 0.04),
            r.gain.exponentialRampToValueAtTime(1e-4, o + 2.8),
            s.connect(r).connect(Cs.destination),
            s.start(o),
            s.stop(o + 3));
        }
        Wc++;
      };
      (i(), (tf = setInterval(i, 455)));
    } else (clearInterval(tf), await Cs.suspend());
    (tt("music").setAttribute("aria-pressed", Wr),
      (tt("music").title = Wr ? "Pause music" : "Play music"),
      tt("music").setAttribute("aria-label", tt("music").title));
  } catch {
    Kn("Audio is unavailable in this browser.");
  }
};
var Tn,
  pr = 0,
  xf = ["from", "to", "hello", "note"];
function ef(i) {
  (pr !== null && (Tn.captions[pr] = tt("text").value),
    (pr = i),
    (tt("text").value = Tn.captions[i]),
    Array.from(tt("thumbs").children).forEach((t, e) => t.classList.toggle("selected", i === e)));
}
function sh() {
  ((tt("remove").hidden = !Tn.video), (tt("addvideo").textContent = Tn.video ? "Change video" : "Add video"));
}
tt("edit").onclick = () => {
  ((Tn = { ...pe, pics: [...pe.pics], captions: [...pe.captions] }),
    (pr = null),
    xf.forEach((i) => (tt(i).value = pe[i])),
    tt("thumbs").replaceChildren(),
    pe.pics.forEach((i, t) => {
      let e = document.createElement("button");
      ((e.type = "button"), e.setAttribute("aria-label", "Select photo " + (t + 1)), (e.onclick = () => ef(t)));
      let n = new Image();
      ((n.src = i), e.append(n), tt("thumbs").append(e));
    }),
    ef(0),
    sh(),
    tt("settings").showModal());
};
tt("replace").onclick = () => tt("upload").click();
tt("addvideo").onclick = () => tt("clip").click();
tt("remove").onclick = () => {
  ((Tn.video = null), sh());
};
function _f(i) {
  return new Promise((t, e) => {
    let n = new FileReader();
    ((n.onload = () => t(n.result)), (n.onerror = e), n.readAsDataURL(i));
  });
}
function xr(i) {
  tt("custom")
    .querySelectorAll("button")
    .forEach((t) => (t.disabled = i));
}
tt("upload").onchange = async (i) => {
  let t = i.target.files[0];
  if (!t) return;
  ((i.target.value = ""), xr(!0));
  let e = pr;
  try {
    let n = await of(await _f(t)),
      s = Math.min(1, 1800 / Math.max(n.width, n.height)),
      r = tn(Math.round(n.width * s), Math.round(n.height * s));
    (r.drawImage(n, 0, 0, r.canvas.width, r.canvas.height),
      (Tn.pics[e] = r.canvas.toDataURL("image/jpeg", 0.91)),
      (tt("thumbs").children[e].firstChild.src = Tn.pics[e]));
  } catch {
    tt("info").textContent = "Couldn\u2019t open this image. Try a JPG or PNG.";
  } finally {
    xr(!1);
  }
};
tt("clip").onchange = async (i) => {
  let t = i.target.files[0];
  if (t) {
    if (((i.target.value = ""), t.size > 36 * 1024 ** 2)) {
      tt("info").textContent = "Choose a video up to 36 MB so the gift can open on mobile.";
      return;
    }
    xr(!0);
    try {
      let e = await _f(t),
        n = document.createElement("video");
      (await new Promise((s, r) => {
        ((n.onloadeddata = s), (n.onerror = r), (n.muted = !0), (n.src = e), n.load());
      }),
        (Tn.video = e),
        sh(),
        (tt("info").textContent = "Your video will appear on the TV and in the museum."));
    } catch {
      tt("info").textContent = "This video couldn\u2019t play here. Try an MP4 with H.264 video.";
    } finally {
      xr(!1);
    }
  }
};
function vf() {
  for (let i of xf) {
    let t = tt(i).value.trim();
    if (!t && i !== "hello") return (tt(i).focus(), !1);
    Tn[i] = t;
  }
  return ((Tn.captions[pr] = tt("text").value.trim()), !0);
}
tt("custom").onsubmit = async (i) => {
  if ((i.preventDefault(), !!vf())) {
    ((pe = Tn), xr(!0), tt("settings").close(), await af(), xr(!1));
    try {
      (await sf(pe), Kn("House saved on this device."));
    } catch {
      Kn("Storage unavailable. Download a gift copy to keep your changes.");
    }
  }
};
tt("export").onclick = () => {
  if (!tt("custom").reportValidity() || !vf()) return;
  let t = JSON.stringify(Tn, null, 2),
    e = new Blob([t], { type: "application/json;charset=utf-8" }),
    n = document.createElement("a");
  ((n.href = URL.createObjectURL(e)),
    (n.download = "gift.json"),
    n.click(),
    setTimeout(() => URL.revokeObjectURL(n.href), 6e4),
    (tt("info").textContent = "Downloaded gift.json. Replace public/data/gift.json to update the website."));
};
async function Gx() {
  (await Fx(),
    await af(),
    Dn.pose(0, 0.1, 0, ""),
    wn.pose(0, 0.1, 0, ""),
    nh(),
    is.render(Ii, ie),
    setTimeout(
      () => {
        ((tt("loader").style.opacity = 0),
          (tt("loader").style.pointerEvents = "none"),
          es(pe.hello),
          setTimeout(() => (tt("loader").hidden = !0, window.dispatchEvent(new Event("house-ready"))), 660));
      },
      Math.max(0, 1100 - performance.now()),
    ),
    requestAnimationFrame(df));
}
Gx().catch((i) => {
  ((tt("loader").querySelector("small").textContent = "The gallery couldn\u2019t open. Please reload."),
    console.error(i));
});
})();

}
