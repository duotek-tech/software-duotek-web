# Opening Film

How the first screen works. Code: `components/film-hero.tsx` and the "Opening film" part of `app/globals.css`.

## 1. What the visitor sees

A single code-lit block at night, with the headline. Scrolling plays a rendered film in which the block becomes a city. Each delivery stage from `content/services.ts` appears as its part of the film plays:

| Beat | Film | Copy |
| --- | --- | --- |
| Open | One lit block | Headline and calls to action |
| Discover | The first outlines appear | "It starts with one block." |
| Design | The whole plan in wireframe | "Then the whole plan, in outline." |
| Develop | Modules stack into towers | "Built up, piece by piece." |
| Launch & Support | The windows light up | "Then the lights come on." |
| Close | The finished skyline under a pale steel horizon | "Build different." |

The film stays dark to the end. Its last part fades into the page canvas (`--end` on `.film-stage`), so the work section carries straight on.

## 2. How scrolling drives the film

- `.film` is a tall track (640vh, or 560vh in portrait) and `.film-stage` sticks inside it.
- `BEAT_WINDOWS` sets the scroll range in which each beat's copy is on screen. `FILM_MAP` converts scroll progress into film progress so each stage lands with its copy. Change them together.
- The video is downloaded whole and sought from memory, so scrubbing never waits on the network. It is encoded with a keyframe every six frames to keep seeking quick.
- `#process` points at the start of the Discover beat. If `BEAT_WINDOWS` or the track height changes, update `.film-anchor` too.

## 3. What loads

- First paint uses a still (13 KB in portrait, 18 KB in landscape). The headline never waits for the video.
- One video follows at low priority: 2.0 MB in portrait, 2.3 MB on ordinary landscape screens, 4.6 MB on large or high-density ones.
- With data saver on, or on a 2G connection, no video is requested. The still for each beat stands in, as it does if the download fails.

## 4. Without motion or JavaScript

The pinned layout applies only when scripts run and `prefers-reduced-motion` is not set. Otherwise the beats are a plain sequence of full-height stills with the same copy, in the same order.

## 5. Changing the film

The film is rendered from code in `assets/film/`. Its [README](../assets/film/README.md) has the render steps.
