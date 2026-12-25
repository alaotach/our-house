# Our House

An interactive, walkable three-level 3D memory gallery built with Three.js and bundled with Vite.

## Project Structure

```
homee/
├── index.html                  # App shell and UI markup
├── package.json                # Vite scripts and dev dependencies
├── vite.config.js              # Vite configuration
├── CREDITS.md                  # Third-party licenses & asset credits
├── public/
│   ├── audio/                  # Sound effects (paper, seat, foot, step)
│   ├── data/
│   │   └── gift.json           # Names, dedication, welcome line, captions & photo paths
│   ├── fonts/
│   │   ├── dm-sans.ttf         # Bundled DM Sans font
│   │   └── OFL.txt             # SIL Open Font License 1.1
│   └── images/
│       └── gallery/            # Framed memory photos (photo-01.webp .. photo-09.webp)
└── src/
    ├── main.js                 # Entry point (loads CSS, gift.json, boots app)
    ├── styles/
    │   └── main.css            # All layout, HUD, dialog & responsive styles
    └── js/
        └── app.js              # Three.js v170 + Our House scene, rooms & interactions
```

## Getting Started

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (default `http://localhost:5173`).

## Building for Production

```bash
npm run build
npm run preview
```

Deploy the generated `dist/` folder to any static host (Vercel, Netlify, Cloudflare Pages, etc.).

## Customizing Content

Edit `public/data/gift.json` to update:
- `from` / `to`: Names shown on the loader and companion tag
- `note`: Dedication line
- `hello`: Welcome speech bubble on arrival
- `pics` & `captions`: Image paths under `public/images/gallery/` and their captions
- `video`: Optional video URL shown on the living room screen when sitting down

## Playing together

- Choose **19th** or click the cake. Both people walk to the table. Choose **Play all** to run the ten scenes, or select one to replay it. Drag to orbit, scroll to zoom, and press Escape or Done to leave.
- Press **G** for Our duet. Tap the ring or press Space as the two rings meet. Each of 19 beats scores once. The best result is saved in your browser. Press G again or use the close button to stop.
- The map shows the live room, gold doorways, your companion in rose, and dots along your planned walk. Click it to choose a room. Movement takes over from auto-walking.

Run the regression suite with `node --test tests/*.js`. The motion and scoring helpers are independent of the renderer. Birthday hand targets resolve in `choreography.js` after both character poses, and `motion.js` supplies floor and stair gait.

### BTS fridge magnet

In Kitchen & dining, tap the glowing player on the closed fridge, or use Explore → BTS record player. The eight smaller magnets select the first eight tracks. Music keeps playing when you close the panel. Tap the current song to reopen it.

Edit [src/data/bts.json](src/data/bts.json) to change the order or fill in each `src`. For example, put your licensed track at `public/audio/bts/spring-day.mp3` and set its `src` to `"/audio/bts/spring-day.mp3"`. Rebuild after editing the JSON. Files in public are accessible to anyone visiting the site. You can also use a direct HTTPS audio URL or choose a local audio file for this session without uploading it. Auto-advance skips empty paths.

### Birthday concert scene

Open **Celebrate 19th Birthday → BTS concert** for the rendered 3D arena, animated 3D crowd, and your two player avatars together in front of the giant screen. Aryan lifts Kritika onto his shoulders while the video plays. Choose either the supplied Singapore live performance or the music video; press **Start the concert** to play its audio. Both clips are in `public/video/` and, like other files in `public`, will be accessible to anyone visiting a deployed site.

## Phone controls and two-player sessions

The game starts in single player as My Love. Aryan follows her and can join her in activities. Drag the left stick, swipe the scene with a second finger to look around, and pinch to zoom. Sprint toggles running for the stick and walking routes. Tap furniture directly or open Play for larger buttons, room actions, weather and surprise hugs. The reading room still has its secret book.

To play on two phones, open Play → Play together → Invite as My Love. Send the private link to Aryan, who opens it and selects Join as Aryan. Keep both tabs open. Use Meet partner to reach the same room before starting an activity. Connection → Return to solo ends the session.

- The included server and Vite support a single-link invite. For a private LAN, run `npm run build` and `HOST=0.0.0.0 node server.js`, then open the computer's LAN address on port 3000 on both phones. Use the reachable LAN address when creating the invite.
- For remote play, run `node server.js` behind an HTTPS proxy with streaming enabled for `/house-peer/`. Use one server process. Avoid logging these URLs, which include private session keys. Unused invites expire after five minutes. Sessions are in memory and end when either stream closes. Movement and shared actions pass through the server.
- Static hosting uses WebRTC with a reply code. Paste Aryan's reply on the inviting device and tap Connect. This mode uses Google STUN. Some networks require a TURN server, configurable via `window.OUR_HOUSE_ICE` with short-lived ICE credentials. Direct pairing can reveal network addresses to the other player.
- Shared features include movement, weather, hugs, sitting, dancing, forehead kisses, the guided horse ride, the counter picnic and balcony scenes. Other activities and saves, including wish text, letter progress, outfits, pantry and personal media, stay local. The shooting star effect is shared.
- Run `node --test tests/*.js` for automated checks.
