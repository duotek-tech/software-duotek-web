# Duotek Software Design System

Single source of truth for colour, typography, controls, spacing and motion. Everything here lives in `app/globals.css`.

## 1. The idea

The whole page is one graphite night. It opens on a film of a skyline that builds itself from one code-lit block, in step with the four delivery stages. As the film ends, the water at the foot of the skyline melts into the page canvas, and every section below continues on that same canvas. The enquiry form returns to the finished, lit skyline.

There is no light section. A jump from the dark film to a pale background was tried and rejected. Separate content with space, hairlines and raised panels instead.

## 2. Colour

| Token | Value | Usage |
| --- | --- | --- |
| `--canvas` | `#0a0c0f` | The page background everywhere, including the privacy and 404 pages |
| `--raised` | `#14181d` | Raised panels: the group note, consent banner, media placeholders |
| `--ink` | `#f3f5f7` | Headings and primary text |
| `--ink-2` | 74% of ink | Supporting text |
| `--line` | 16% of ink | Rules, card edges and borders |
| `--orange` / `--orange-hover` | `#ef5b24` / `#ff7440` | Primary actions, stage numbers, progress, focus outline |

The greys lean slightly cool. Keep warm tints out of the canvas and the film's light: orange over a dark warm base turns brown. Orange is for accents only, and text on an orange fill is `--canvas`, never white.

## 3. Typography

Fonts are bundled with Fontsource and imported in `app/layout.tsx`. There is no Google Fonts request.

- **Display (`--display`)**: Mona Sans Variable, widened with `font-stretch` 108–118% and set around weight 620. Tight tracking (about `-0.04em`) and line height near 1. Sentence case.
- **Body (`--body`)**: DM Sans Variable, 16px and up for reading text. Nothing on the page is set below 14px.

Section headings are `clamp(38px, 5.6vw, 88px)`; FAQ and enquiry headings are slightly smaller because they share a row. Film headlines scale with the viewport and have their own sizes for portrait, small-phone and landscape-phone screens.

## 4. Controls

- **Buttons**: `.btn` with one variant: `.btn-primary` (orange), `.btn-light` (solid light, for the main action inside a section) or `.btn-ghost` (outline). Pill shape, at least 44px tall.
- **Radius**: `--radius` is 28px, or 22px on phones, for cards and media. Form fields use 14px.
- **Focus**: `2px solid var(--orange)` with a 3px offset on every focusable element.

## 5. Layout

- `.container` is `min(1400px, 100% - 2 × --gutter)`. The gutter is `clamp(20px, 4.4vw, 64px)`. The film is wider: its copy and stage rail share `--film-gutter`, which keeps the text clear of the tower on large screens.
- `.section` puts `--section` (`clamp(88px, 11vw, 176px)`) above and below. Adjacent sections share one gap.
- Breakpoints: 1099px (enquiry becomes one column), 899px (menu button, work cards stop stacking), 599px (phones), 359px (very small phones). The film also switches on shape: `max-aspect-ratio: 4/5` uses the portrait film with copy above the skyline.

## 6. Motion

- **Opening film**: see [HERO-ENTRANCE.md](HERO-ENTRANCE.md).
- **Reveals**: add `data-reveal` to an element for a one-time rise as it enters. `components/motion-layer.tsx` runs it.
- **Work cards**: stick and stack on wide screens. The covered card shrinks and dims through `--covered`.
- **About statement**: words fill in as they are read (`data-manifesto`).

All motion is CSS and small scroll handlers; there is no animation library. With reduced motion or without JavaScript, every section is fully visible and still.

## 7. Related documents

- [SELECTED-WORK.md](SELECTED-WORK.md): project data, links and artwork
- [STAGE-06-ENQUIRY-FOOTER.md](STAGE-06-ENQUIRY-FOOTER.md): enquiry form rules and footer content
- [IMAGE-ASSETS.md](IMAGE-ASSETS.md): what is served from `public/`
