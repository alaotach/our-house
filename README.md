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
