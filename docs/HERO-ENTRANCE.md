# Hero & Split Navigation Entrance Choreography

Documented architectural record for the initial page-load entrance sequence (`components/hero-stage.tsx`, `components/site-header.tsx`, `app/layout.tsx`, `app/globals.css`).

## 1. Architecture & Wrapper Isolation

To guarantee entrance animations never conflict with ScrollTrigger scrub positioning (`fromTo` transforms on scroll), entrance motion and scroll-driven motion occupy completely isolated wrapper layers:

| Layer | Role | Owners |
| --- | --- | --- |
| Layout Anchor (`.hero-d-slot` / `.hero-m-slot`) | Responsive resting anchor geometry | CSS breakpoints (`1024+`, `768–1023`, `< 768`) |
| Scroll Motion (`.hero-d-motion` / `.hero-m-motion`) | Continuous scroll sweep & mobile outward fan | GSAP ScrollTrigger (`HeroStage` `useEffect`) |
| Entrance Surface (`.hero-d-enter` / `.hero-m-enter`) | Initial viewport-entry vector glide | GSAP entrance timeline (`HeroStage` `useIsomorphicLayoutEffect`) |
| Typography Mask (`.hero-line-mask` > `.hero-line-inner`) | Vertical masked wipe for `BUILD` / `DIFFERENT.` without affecting `h1` scroll exit (`displayTypeRef`) | GSAP entrance timeline (`clearProps: "transform"`) |
| Supporting Copy & Cue | Children inside `copyLockupRef` (`claim`, `subcopy`, `cta-row`) and outer `.hero-eyebrow-enter` / `.hero-scroll-cue-enter` | GSAP entrance timeline (`clearProps: "transform,opacity"`) |
| Split Navigation (`.site-header-split`) | Coordinated top fade/glide of `.nav-brand-pill`, `.nav-center-pill`, `.nav-right-cluster` | `SiteHeader` GSAP timeline synced via `duotek:hero-entrance-accel` / `snap` events |

## 2. Pre-Paint Guard Without LCP or No-JS Penalty

- Server HTML renders all hero typography, CTAs, surfaces, and navigation readable with zero loading curtain, spinner, or artificial delay.
- `app/layout.tsx` includes a tiny `<head>` inline script setting `data-hero-prep="1"` on `<html>` only when `window.scrollY <= 40`, no section hash (`#work`, `#services`, etc.) is active, and `prefers-reduced-motion` is disabled.
- `app/globals.css` pairs `[data-hero-prep="1"]` with a non-blocking emergency CSS reveal fallback (`heroPrepFallback` after `2.2s`).
- `HeroStage`'s synchronous `useIsomorphicLayoutEffect` removes `data-hero-prep` **before** constructing its GSAP timelines so CSS pre-paint transforms never double-stack onto GSAP `yPercent` / `scale`, and GSAP clears all inline `transform` / `opacity` properties upon completion (`clearProps`).

## 3. Interruption, Scroll Restoration & Reduced Motion

- **Immediate scrolling during entrance**: passive `scroll`, `wheel`, and `touchmove` listeners accelerate active entrance timelines (`timeScale(4.2)`) and emit `duotek:hero-entrance-accel` without locking native scroll. Jumping past `40px` or restoring mid-page via `pageshow` / refresh snaps to finished state immediately.
- **Anchor links & back/forward navigation**: `#section` hash loads and mid-page scroll restorations skip the entrance timeline cleanly.
- **Mobile (< 768px)**: dedicated compact entrance timeline (`~1.24s`) with smaller vectors and zero heavy blur or excessive 3D perspective.
- **Reduced motion**: skips both pre-paint preparation and GSAP entrance motion while keeping full unpinned layout readability.

## 4. Browser Verification Log

Verified against static export output (`out/`) across desktop (`1440×900`) and mobile (`390×844`, `320×640`):
- Initial page visit (desktop & mobile) and hard refresh at top (`scrollWidth <= clientWidth`, `opacity: 1`)
- Immediate scroll interruption at ~`130ms` during entrance transitioning smoothly into `ScrollTrigger` sweep
- Refresh while halfway down (`y = 4200px`) restoring to top with settled hero state
- Anchor navigation (`/#work`), browser history `privacy -> back()`, Slow 3G network emulation, and `prefers-reduced-motion: reduce`
- Zero runtime console errors or uncaught page exceptions
