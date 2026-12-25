# Skyline film source

The opening film in `public/film/` is rendered from `scene.js` (three.js). Nothing here ships to the site.

To change and re-render it, copy this folder outside the repo as `<work>/film`, then from `<work>`:

```bash
npm init -y && npm i three@0.188 playwright-core ffmpeg-static
node film/serve.mjs "$PWD" 4810 &                                 # keep running
node film/render.mjs landscape 1920 1080 24 168 film/fl           # needs Google Chrome
node film/render.mjs portrait 720 1280 24 168 film/fp
cd film && CRF=30 FFMPEG=../node_modules/ffmpeg-static/ffmpeg bash encode.sh
```

Copy `enc/wide-1080.mp4`, `enc/wide-720.mp4` and `enc/tall-720.mp4` to `public/film/` as `skyline-wide-1080.mp4`,
`skyline-wide-720.mp4` and `skyline-tall-720.mp4`. The stills are frames from the same render, at these points in the
film: open 0, discover 0.20, design 0.36, develop 0.60, launch 0.79, close 0.97. `still-night-wide.webp` is 0.79
rendered with `?shift=-0.06`, which moves the main tower clear of the enquiry form.

If you retime the film, update `FILM_MAP` in `components/film-hero.tsx` so each stage still lands with its copy.
