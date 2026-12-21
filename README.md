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

Edit [src/data/bts.json](src/data/bts.json) to change the order or fill in each `src`. For example, put your licensed track at `public/audio/bts/spring-day.mp3` and set its `src` to `"/audio/bts/spring-day.mp3"`. Rebuild after editing the JSON. Files in public are accessible to anyone visiting the site. You can also use a direct HTTPS audio URL or choose a local audio file for this session without uploading it. Auto-advance skips empty paths. No BTS recordings are included.
