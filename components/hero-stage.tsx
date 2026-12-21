"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { track } from "@/lib/analytics";
import { HeroDesktopStage } from "@/components/hero/hero-desktop";
import { HeroMobileStage } from "@/components/hero/hero-mobile";

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function HeroStage() {
  const runwayRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const gridBgRef = useRef<HTMLDivElement>(null);
  const eyebrowEnterRef = useRef<HTMLDivElement>(null);
  const metaRef = useRef<HTMLSpanElement>(null);
  const displayTypeRef = useRef<HTMLHeadingElement>(null);
  const buildLineRef = useRef<HTMLSpanElement>(null);
  const differentLineRef = useRef<HTMLSpanElement>(null);
  const copyLockupRef = useRef<HTMLDivElement>(null);
  const claimRef = useRef<HTMLParagraphElement>(null);
  const subcopyRef = useRef<HTMLParagraphElement>(null);
  const ctaRowRef = useRef<HTMLDivElement>(null);
  const scrollCueEnterRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLAnchorElement>(null);
  const progressLineRef = useRef<HTMLSpanElement>(null);

  // Desktop & Tablet (>= 768px) refs: isolated Layout Anchor -> Scroll Motion -> Load Entrance
  const dCanvasRef = useRef<HTMLDivElement>(null);
  const dAnchorOpsRef = useRef<HTMLDivElement>(null);
  const dAnchorWebRef = useRef<HTMLDivElement>(null);
  const dAnchorMobRef = useRef<HTMLDivElement>(null);
  const dMotionOpsRef = useRef<HTMLDivElement>(null);
  const dMotionWebRef = useRef<HTMLDivElement>(null);
  const dMotionMobRef = useRef<HTMLDivElement>(null);
  const dEnterOpsRef = useRef<HTMLDivElement>(null);
  const dEnterWebRef = useRef<HTMLDivElement>(null);
  const dEnterMobRef = useRef<HTMLDivElement>(null);

  // Mobile (< 768px) refs: isolated Layout Anchor -> Scroll Motion -> Load Entrance
  const mCanvasRef = useRef<HTMLDivElement>(null);
  const mAnchorLeftRef = useRef<HTMLDivElement>(null);
  const mAnchorCenterRef = useRef<HTMLDivElement>(null);
  const mAnchorRightRef = useRef<HTMLDivElement>(null);
  const mMotionLeftRef = useRef<HTMLDivElement>(null);
  const mMotionCenterRef = useRef<HTMLDivElement>(null);
  const mMotionRightRef = useRef<HTMLDivElement>(null);
  const mEnterLeftRef = useRef<HTMLDivElement>(null);
  const mEnterCenterRef = useRef<HTMLDivElement>(null);
  const mEnterRightRef = useRef<HTMLDivElement>(null);

  // Coordinated initial page-load entrance choreography (~1.25s mobile / ~1.38s desktop)
  useIsomorphicLayoutEffect(() => {
    const root = document.documentElement;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hasSectionHash = Boolean(window.location.hash && window.location.hash !== "#home");
    const startedScrolled = window.scrollY > 40;

    if (reducedMotion || hasSectionHash || startedScrolled) {
      root.removeAttribute("data-hero-prep");
      return;
    }

    const stage = stageRef.current;
    const gridBg = gridBgRef.current;
    const eyebrowEnter = eyebrowEnterRef.current;
    const buildLine = buildLineRef.current;
    const differentLine = differentLineRef.current;
    const claim = claimRef.current;
    const subcopy = subcopyRef.current;
    const ctaRow = ctaRowRef.current;
    const scrollCueEnter = scrollCueEnterRef.current;
    const dEnterOps = dEnterOpsRef.current;
    const dEnterWeb = dEnterWebRef.current;
    const dEnterMob = dEnterMobRef.current;
    const mEnterLeft = mEnterLeftRef.current;
    const mEnterCenter = mEnterCenterRef.current;
    const mEnterRight = mEnterRightRef.current;

    if (!stage || !gridBg || !eyebrowEnter || !buildLine || !differentLine || !claim || !subcopy || !ctaRow || !scrollCueEnter) {
      root.removeAttribute("data-hero-prep");
      return;
    }

    // Remove CSS pre-paint guard BEFORE GSAP reads transforms so CSS translate3d never stacks onto GSAP yPercent
    root.removeAttribute("data-hero-prep");

    // On slow throttled networks where CSS fallback already revealed hero copy before hydration,
    // avoid re-hiding visible text back to opacity: 0 (eliminates secondary LCP render delay)
    const fallbackElapsed = typeof performance !== "undefined" && performance.now() > 1300;
    if (fallbackElapsed) {
      return;
    }

    const isMobile = window.innerWidth < 768;
    let entranceTl: gsap.core.Timeline | null = null;
    let accelerated = false;

    const cleanupEntranceListeners = () => {
      window.removeEventListener("scroll", handleScrollInterrupt);
      window.removeEventListener("wheel", handleScrollInterrupt);
      window.removeEventListener("touchmove", handleScrollInterrupt);
      window.removeEventListener("pageshow", handlePageShowRestore);
    };

    const accelerateToSettle = () => {
      if (accelerated || !entranceTl || !entranceTl.isActive()) return;
      accelerated = true;
      entranceTl.timeScale(4.2);
      window.dispatchEvent(new CustomEvent("duotek:hero-entrance-accel"));
      cleanupEntranceListeners();
    };

    const snapComplete = () => {
      if (!entranceTl) return;
      accelerated = true;
      entranceTl.progress(1).kill();
      window.dispatchEvent(new CustomEvent("duotek:hero-entrance-snap"));
      cleanupEntranceListeners();
    };

    function handleScrollInterrupt() {
      if (window.scrollY > 40) {
        snapComplete();
        return;
      }
      accelerateToSettle();
    }

    function handlePageShowRestore(event: PageTransitionEvent) {
      if (event.persisted || window.scrollY > 40) {
        snapComplete();
      }
    }

    const ctx = gsap.context(() => {
      entranceTl = gsap.timeline({
        onComplete: () => {
          cleanupEntranceListeners();
        },
      });

      if (isMobile) {
        // Lightweight dedicated mobile entrance (~1.24s) avoiding heavy blur or desktop vectors
        entranceTl
          .fromTo(
            gridBg,
            { opacity: 0.25 },
            { opacity: 1, duration: 0.65, ease: "power2.out", clearProps: "opacity" },
            0
          )
          .fromTo(
            eyebrowEnter,
            { y: 10, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.48, ease: "power3.out", clearProps: "transform,opacity" },
            0.05
          )
          .fromTo(
            buildLine,
            { y: 0, yPercent: 106 },
            { y: 0, yPercent: 0, duration: 0.64, ease: "power4.out", clearProps: "transform" },
            0.08
          )
          .fromTo(
            differentLine,
            { y: 0, yPercent: 106 },
            { y: 0, yPercent: 0, duration: 0.66, ease: "power4.out", clearProps: "transform" },
            0.16
          );

        if (mEnterCenter && mEnterLeft && mEnterRight) {
          entranceTl
            .fromTo(
              mEnterCenter,
              { y: 18, scale: 0.96 },
              { y: 0, scale: 1, duration: 0.56, ease: "power3.out", clearProps: "transform" },
              0.12
            )
            .fromTo(
              mEnterLeft,
              { x: -16, y: 22, scale: 0.95, opacity: 0 },
              { x: 0, y: 0, scale: 1, opacity: 1, duration: 0.66, ease: "power3.out", clearProps: "transform,opacity" },
              0.3
            )
            .fromTo(
              mEnterRight,
              { x: 16, y: 22, scale: 0.95, opacity: 0 },
              { x: 0, y: 0, scale: 1, opacity: 1, duration: 0.66, ease: "power3.out", clearProps: "transform,opacity" },
              0.36
            );
        }

        entranceTl
          .fromTo(
            subcopy,
            { y: 8 },
            { y: 0, duration: 0.36, ease: "power3.out", clearProps: "transform" },
            0.14
          )
          .fromTo(
            [claim, ctaRow],
            { y: 12, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.36,
              stagger: 0.06,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
            0.2
          )
          .fromTo(
            scrollCueEnter,
            { y: 8, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.36, ease: "power2.out", clearProps: "transform,opacity" },
            0.44
          );
      } else {
        // Coordinated desktop & tablet entrance (~1.38s)
        entranceTl
          .fromTo(
            gridBg,
            { opacity: 0.22, scale: 1.035 },
            { opacity: 1, scale: 1, duration: 0.78, ease: "power2.out", clearProps: "transform,opacity" },
            0
          )
          .fromTo(
            eyebrowEnter,
            { y: 12, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.54, ease: "power3.out", clearProps: "transform,opacity" },
            0.06
          )
          .fromTo(
            buildLine,
            { y: 0, yPercent: 108 },
            { y: 0, yPercent: 0, duration: 0.74, ease: "power4.out", clearProps: "transform" },
            0.1
          )
          .fromTo(
            differentLine,
            { y: 0, yPercent: 108 },
            { y: 0, yPercent: 0, duration: 0.76, ease: "power4.out", clearProps: "transform" },
            0.2
          );

        if (dEnterOps && dEnterWeb && dEnterMob) {
          entranceTl
            .fromTo(
              dEnterOps,
              { x: 54, y: -30, scale: 0.94, opacity: 0 },
              { x: 0, y: 0, scale: 1, opacity: 1, duration: 0.86, ease: "power3.out", clearProps: "transform,opacity" },
              0.26
            )
            .fromTo(
              dEnterWeb,
              { x: -20, y: 46, scale: 0.95, opacity: 0 },
              { x: 0, y: 0, scale: 1, opacity: 1, duration: 0.88, ease: "power3.out", clearProps: "transform,opacity" },
              0.36
            )
            .fromTo(
              dEnterMob,
              { x: 38, y: 30, scale: 0.92, opacity: 0 },
              { x: 0, y: 0, scale: 1, opacity: 1, duration: 0.82, ease: "power3.out", clearProps: "transform,opacity" },
              0.46
            );
        }

        entranceTl
          .fromTo(
            subcopy,
            { y: 10 },
            { y: 0, duration: 0.48, ease: "power3.out", clearProps: "transform" },
            0.5
          )
          .fromTo(
            [claim, ctaRow],
            { y: 16, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.54,
              stagger: 0.09,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
            0.62
          )
          .fromTo(
            scrollCueEnter,
            { y: 10, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.5, ease: "power2.out", clearProps: "transform,opacity" },
            0.88
          );
      }
    }, stage);

    // SyncScrollTrigger + entrance listeners
    window.addEventListener("scroll", handleScrollInterrupt, { passive: true });
    window.addEventListener("wheel", handleScrollInterrupt, { passive: true });
    window.addEventListener("touchmove", handleScrollInterrupt, { passive: true });
    window.addEventListener("pageshow", handlePageShowRestore);

    return () => {
      cleanupEntranceListeners();
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    const runway = runwayRef.current;
    const stage = stageRef.current;
    const dCanvas = dCanvasRef.current;
    const dAnchorOps = dAnchorOpsRef.current;
    const dAnchorWeb = dAnchorWebRef.current;
    const dAnchorMob = dAnchorMobRef.current;
    const dMotionOps = dMotionOpsRef.current;
    const dMotionWeb = dMotionWebRef.current;
    const dMotionMob = dMotionMobRef.current;

    const mCanvas = mCanvasRef.current;
    const mAnchorLeft = mAnchorLeftRef.current;
    const mAnchorCenter = mAnchorCenterRef.current;
    const mAnchorRight = mAnchorRightRef.current;
    const mMotionLeft = mMotionLeftRef.current;
    const mMotionCenter = mMotionCenterRef.current;
    const mMotionRight = mMotionRightRef.current;

    if (
      !runway ||
      !stage ||
      !dCanvas ||
      !dAnchorOps ||
      !dAnchorWeb ||
      !dAnchorMob ||
      !dMotionOps ||
      !dMotionWeb ||
      !dMotionMob ||
      !mCanvas ||
      !mAnchorLeft ||
      !mAnchorCenter ||
      !mAnchorRight ||
      !mMotionLeft ||
      !mMotionCenter ||
      !mMotionRight
    ) {
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    let cancelled = false;
    let refreshRaf = 0;

    /**
     * Computes coordinated midpoint (broad balanced showcase) and exit targets
     * using the live canvas container dimensions and actual rendered anchor boxes.
     */
    const getDesktopSweep = (isTablet: boolean) => {
      const cw = dCanvas.clientWidth;
      const ch = dCanvas.clientHeight;
      const sw = stage.clientWidth;
      const sh = stage.clientHeight;

      const wWeb = dAnchorWeb.offsetWidth;
      const hWeb = dAnchorWeb.offsetHeight;
      const wOps = dAnchorOps.offsetWidth;
      const hOps = dAnchorOps.offsetHeight;
      const wMob = dAnchorMob.offsetWidth;
      const hMob = dAnchorMob.offsetHeight;

      const gutter = Math.max(28, Math.min(cw, ch) * 0.055);
      const toDelta = (anchor: HTMLElement, left: number, top: number) => ({
        dx: left - anchor.offsetLeft,
        dy: top - anchor.offsetTop,
      });

      // Midpoint (~46% scroll): broad, balanced visual spread across full canvas
      const webMidLeft = cw * (isTablet ? 0.04 : 0.055);
      const webMidTop = ch * (isTablet ? 0.08 : 0.07);

      const opsMidLeft = cw * (isTablet ? 0.1 : 0.14);
      const opsMinTop = webMidTop + hWeb + gutter;
      const opsMidTop = Math.min(ch * 0.94 - hOps, Math.max(opsMinTop, ch * 0.51));

      const mobMidLeft = Math.min(
        cw * 0.85 - wMob,
        Math.max(cw * 0.66, Math.max(webMidLeft + wWeb, opsMidLeft + wOps) + gutter)
      );
      const mobMidTop = Math.max(ch * 0.14, ch * 0.23);

      // Exit (100% scroll / pin release): trailing ~35-45% visibly grazing stage edges — never an empty screen
      const webEndLeft = -(dCanvas.offsetLeft + wWeb * 0.56);
      const webEndTop = -(dCanvas.offsetTop + hWeb * 0.54);

      const opsEndLeft = -(dCanvas.offsetLeft + wOps * 0.62);
      const opsEndTop = opsMidTop - ch * 0.14;

      const mobEndLeft = sw - dCanvas.offsetLeft - wMob * 0.44;
      const mobEndTop = -(dCanvas.offsetTop + hMob * 0.46);
      void sh;

      return {
        webMid: toDelta(dAnchorWeb, webMidLeft, webMidTop),
        webEnd: toDelta(dAnchorWeb, webEndLeft, webEndTop),
        opsMid: toDelta(dAnchorOps, opsMidLeft, opsMidTop),
        opsEnd: toDelta(dAnchorOps, opsEndLeft, opsEndTop),
        mobMid: toDelta(dAnchorMob, mobMidLeft, mobMidTop),
        mobEnd: toDelta(dAnchorMob, mobEndLeft, mobEndTop),
      };
    };

    /**
     * Computes mobile outward fan curves directly from rendered mobile surface bounds.
     * Pinned phase opens the fan gently while copy clears; unpinned phase completes
     * the outward exit in lockstep with natural scroll as the next section enters.
     */
    const getMobileFan = () => {
      const mw = mCanvas.clientWidth;
      const mh = mCanvas.clientHeight;
      const sw = stage.clientWidth;
      const sh = stage.clientHeight;
      const topLimit = mCanvas.offsetTop;

      const leftW = mAnchorLeft.offsetWidth;
      const leftH = mAnchorLeft.offsetHeight;
      const centerH = mAnchorCenter.offsetHeight;
      const rightH = mAnchorRight.offsetHeight;

      // Natural scroll after 104svh->100svh pin release down to bottom-at-18% (end) = 0.82 * sh
      const naturalScrollShift = sh * 0.82;
      const leftViewportBottomAtEnd =
        topLimit + mAnchorLeft.offsetTop + leftH - naturalScrollShift;
      const centerViewportBottomAtEnd =
        topLimit + mAnchorCenter.offsetTop + centerH - naturalScrollShift;
      const rightViewportBottomAtEnd =
        topLimit + mAnchorRight.offsetTop + rightH - naturalScrollShift;

      return {
        // Left website opens smoothly left while copy clears
        leftMidDx: -mw * 0.16,
        leftMidDy: -Math.min(18, mh * 0.055),
        leftEndDx: -(mCanvas.offsetLeft + mAnchorLeft.offsetLeft + leftW + 24),
        leftEndDy: -Math.max(36, leftViewportBottomAtEnd + 24),

        // Centre Objects finishes exiting cleanly above top edge right as marquee reaches ~18% viewport height
        centerMidDy: -Math.min(22, mh * 0.065),
        centerEndDy: -Math.max(48, centerViewportBottomAtEnd + 32),

        // Right dashboard mirrors smoothly right
        rightMidDx: mw * 0.16,
        rightMidDy: -Math.min(16, mh * 0.05),
        rightEndDx: sw - (mCanvas.offsetLeft + mAnchorRight.offsetLeft) + 24,
        rightEndDy: -Math.max(32, rightViewportBottomAtEnd + 20),
      };
    };

    const scheduleRefresh = () => {
      if (cancelled) return;
      cancelAnimationFrame(refreshRaf);
      refreshRaf = requestAnimationFrame(() => {
        if (!cancelled) {
          ScrollTrigger.refresh(true);
        }
      });
    };

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Shared desktop + tablet continuous outward choreography builder
      const buildDesktopSweep = (isTablet: boolean) => {
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: runway,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.42,
            invalidateOnRefresh: true,
          },
        });

        tl.to(progressLineRef.current, { scaleX: 1, duration: 1 }, 0);

        // Typography exits promptly ahead of the sweeping surfaces
        tl.fromTo(
          copyLockupRef.current,
          { y: 0, opacity: 1 },
          { y: -42, opacity: 0, duration: 0.22 },
          0
        );
        tl.fromTo(
          [metaRef.current, scrollCueRef.current],
          { opacity: 1 },
          { opacity: 0, duration: 0.16 },
          0.04
        );
        tl.fromTo(
          displayTypeRef.current,
          { y: 0, scale: 1, opacity: 1 },
          { y: -145, scale: 1.04, opacity: 0, duration: 0.32 },
          0.08
        );

        // Phase 1 (0 -> 0.46): Broad balanced composition spread, no central clustering
        tl.fromTo(
          dMotionWeb,
          { x: 0, y: 0, z: 35, rotateX: 4, rotateY: -6, rotateZ: 1.2, scale: 1 },
          {
            x: () => getDesktopSweep(isTablet).webMid.dx,
            y: () => getDesktopSweep(isTablet).webMid.dy,
            z: 65,
            rotateX: 5,
            rotateY: 7,
            rotateZ: -2,
            scale: isTablet ? 0.94 : 0.98,
            ease: "sine.inOut",
            duration: 0.46,
          },
          0
        );
        tl.fromTo(
          dMotionOps,
          { x: 0, y: 0, z: -40, rotateX: 5, rotateY: -10, rotateZ: -2, scale: 1 },
          {
            x: () => getDesktopSweep(isTablet).opsMid.dx,
            y: () => getDesktopSweep(isTablet).opsMid.dy,
            z: 25,
            rotateX: -3,
            rotateY: 9,
            rotateZ: -2.5,
            scale: isTablet ? 0.92 : 0.96,
            ease: "sine.inOut",
            duration: 0.46,
          },
          0
        );
        // C1 continuous curve for Objects app: sine.out to right-balance midpoint
        tl.fromTo(
          dMotionMob,
          { x: 0, y: 0, z: 95, rotateX: 3.5, rotateY: -9, rotateZ: 3, scale: 1 },
          {
            x: () => getDesktopSweep(isTablet).mobMid.dx,
            ease: "sine.out",
            duration: 0.46,
          },
          0
        );
        tl.to(
          dMotionMob,
          {
            y: () => getDesktopSweep(isTablet).mobMid.dy,
            z: 120,
            rotateX: -3,
            rotateY: -5,
            rotateZ: 4.5,
            scale: isTablet ? 0.96 : 1.03,
            ease: "sine.inOut",
            duration: 0.46,
          },
          0
        );

        // Phase 2 (0.46 -> 1.00): Continuous outward sweep past canvas boundaries
        tl.to(
          dMotionWeb,
          {
            x: () => getDesktopSweep(isTablet).webEnd.dx,
            y: () => getDesktopSweep(isTablet).webEnd.dy,
            z: -20,
            rotateX: 9,
            rotateY: 13,
            rotateZ: -6,
            scale: isTablet ? 0.88 : 0.92,
            opacity: 0.72,
            ease: "sine.in",
            duration: 0.54,
          },
          0.46
        );
        tl.to(
          dMotionOps,
          {
            x: () => getDesktopSweep(isTablet).opsEnd.dx,
            y: () => getDesktopSweep(isTablet).opsEnd.dy,
            z: -30,
            rotateX: -6,
            rotateY: 16,
            rotateZ: -7,
            scale: isTablet ? 0.86 : 0.9,
            opacity: 0.68,
            ease: "sine.in",
            duration: 0.54,
          },
          0.46
        );
        tl.to(
          dMotionMob,
          {
            x: () => getDesktopSweep(isTablet).mobEnd.dx,
            ease: "sine.in",
            duration: 0.54,
          },
          0.46
        );
        tl.to(
          dMotionMob,
          {
            y: () => getDesktopSweep(isTablet).mobEnd.dy,
            z: 40,
            rotateX: -8,
            rotateY: -13,
            rotateZ: 12,
            scale: isTablet ? 0.9 : 0.96,
            opacity: 0.72,
            ease: "sine.in",
            duration: 0.54,
          },
          0.46
        );
      };

      mm.add("(min-width: 1024px)", () => {
        buildDesktopSweep(false);
      });

      mm.add("(min-width: 768px) and (max-width: 1023px)", () => {
        buildDesktopSweep(true);
      });

      // 3. Mobile (< 768px): Short pin (~4svh) hands off into natural scroll as next section enters
      mm.add("(max-width: 767px)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: runway,
            start: "top top",
            end: "bottom 18%",
            scrub: 0.3,
            invalidateOnRefresh: true,
          },
        });

        tl.to(progressLineRef.current, { scaleX: 1, duration: 0.16 }, 0);

        // Headline & CTAs clear swiftly before screens rise into text band
        tl.fromTo(
          copyLockupRef.current,
          { y: 0, opacity: 1 },
          { y: -18, opacity: 0, duration: 0.1 },
          0
        );
        tl.fromTo(
          [metaRef.current, scrollCueRef.current],
          { opacity: 1 },
          { opacity: 0, duration: 0.09 },
          0.01
        );
        tl.fromTo(
          displayTypeRef.current,
          { y: 0, opacity: 1 },
          { y: -28, opacity: 0, duration: 0.11 },
          0.02
        );

        // Phase 1 (0 -> 0.22): Gentle initial fan spread while marquee begins rising from below
        tl.fromTo(
          mMotionLeft,
          { x: 0, y: 0, z: -20, rotateX: 3, rotateY: 8, rotateZ: -4.5, scale: 1 },
          {
            x: () => getMobileFan().leftMidDx,
            y: () => getMobileFan().leftMidDy,
            z: 10,
            rotateX: 5,
            rotateY: 13,
            rotateZ: -9.5,
            scale: 1.02,
            ease: "sine.out",
            duration: 0.22,
          },
          0
        );
        tl.fromTo(
          mMotionCenter,
          { x: 0, y: 0, z: 75, rotateX: 2, rotateY: 0, rotateZ: 0, scale: 1 },
          {
            x: 0,
            y: () => getMobileFan().centerMidDy,
            z: 105,
            rotateX: -2,
            rotateY: 0,
            rotateZ: 0,
            scale: 1.04,
            ease: "sine.out",
            duration: 0.22,
          },
          0
        );
        tl.fromTo(
          mMotionRight,
          { x: 0, y: 0, z: -20, rotateX: 3, rotateY: -8, rotateZ: 4.5, scale: 1 },
          {
            x: () => getMobileFan().rightMidDx,
            y: () => getMobileFan().rightMidDy,
            z: 10,
            rotateX: 5,
            rotateY: -13,
            rotateZ: 9.5,
            scale: 1.02,
            ease: "sine.out",
            duration: 0.22,
          },
          0
        );

        // Phase 2 (0.22 -> 1.00): Outward fan finishes right as marquee + services advance up the viewport
        tl.to(
          mMotionLeft,
          {
            x: () => getMobileFan().leftEndDx,
            y: () => getMobileFan().leftEndDy,
            z: -10,
            rotateX: 11,
            rotateY: 22,
            rotateZ: -19,
            scale: 0.96,
            opacity: 0.72,
            ease: "sine.inOut",
            duration: 0.78,
          },
          0.22
        );
        tl.to(
          mMotionCenter,
          {
            x: 0,
            y: () => getMobileFan().centerEndDy,
            z: 60,
            rotateX: -9,
            rotateY: 0,
            rotateZ: 0,
            scale: 0.98,
            opacity: 0.85,
            ease: "sine.inOut",
            duration: 0.78,
          },
          0.22
        );
        tl.to(
          mMotionRight,
          {
            x: () => getMobileFan().rightEndDx,
            y: () => getMobileFan().rightEndDy,
            z: -10,
            rotateX: 11,
            rotateY: -22,
            rotateZ: 19,
            scale: 0.96,
            opacity: 0.72,
            ease: "sine.inOut",
            duration: 0.78,
          },
          0.22
        );
      });
    }, runway);

    ScrollTrigger.refresh(true);

    const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
    fontsReady.then(scheduleRefresh);

    window.addEventListener("load", scheduleRefresh);
    window.addEventListener("pageshow", scheduleRefresh);
    window.addEventListener("resize", scheduleRefresh);

    return () => {
      cancelled = true;
      cancelAnimationFrame(refreshRaf);
      window.removeEventListener("load", scheduleRefresh);
      window.removeEventListener("pageshow", scheduleRefresh);
      window.removeEventListener("resize", scheduleRefresh);
      ctx.revert();
    };
  }, []);

  return (
    <section ref={runwayRef} className="hero-campaign" id="home">
      <div ref={stageRef} className="hero-sticky-stage">
        <div ref={gridBgRef} className="hero-stage-grid-bg" aria-hidden="true" />

        {/* Editorial Headline & CTA Block */}
        <div className="container hero-layout-grid">
          <div className="hero-editorial-stack">
            <div ref={eyebrowEnterRef} className="hero-eyebrow-enter">
              <span ref={metaRef} className="hero-studio-eyebrow">
                WEBSITES, MOBILE APPS &amp; CUSTOM SOFTWARE · DUBAI, UAE
              </span>
            </div>

            <h1 ref={displayTypeRef} className="hero-build-different">
              <span className="hero-line-mask">
                <span ref={buildLineRef} className="hero-line-inner">
                  BUILD
                </span>
              </span>
              <span className="hero-line-mask">
                <span ref={differentLineRef} className="hero-line-inner">
                  DIFFERENT.
                </span>
              </span>
            </h1>

            <div ref={copyLockupRef} className="hero-commercial-lockup">
              <p ref={claimRef} className="hero-claim-line">
                <span>Design with intent.</span>{" "}
                <em>Build without limits.</em>
              </p>
              <p ref={subcopyRef} className="hero-subcopy">
                Duotek Software is the web, mobile app and custom software
                development team of Duotek Group. We design and build digital
                products for businesses in Dubai and across the UAE.
              </p>
              <div ref={ctaRowRef} className="hero-cta-row">
                <a
                  className="hero-btn-primary"
                  href="#enquiry"
                  onClick={() =>
                    track("start_project_click", { cta_location: "hero" })
                  }
                >
                  <span>Start a project</span>
                  <ArrowUpRight size={17} />
                </a>
                <a className="hero-btn-outline" href="#work">
                  <span>Explore selected work</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Desktop & Tablet Floating Digital Surfaces (>= 768px) */}
        <HeroDesktopStage
          canvasRef={dCanvasRef}
          anchorOpsRef={dAnchorOpsRef}
          anchorWebRef={dAnchorWebRef}
          anchorMobRef={dAnchorMobRef}
          motionOpsRef={dMotionOpsRef}
          motionWebRef={dMotionWebRef}
          motionMobRef={dMotionMobRef}
          enterOpsRef={dEnterOpsRef}
          enterWebRef={dEnterWebRef}
          enterMobRef={dEnterMobRef}
        />

        {/* Mobile Floating Surfaces (< 768px) */}
        <HeroMobileStage
          canvasRef={mCanvasRef}
          anchorLeftRef={mAnchorLeftRef}
          anchorCenterRef={mAnchorCenterRef}
          anchorRightRef={mAnchorRightRef}
          motionLeftRef={mMotionLeftRef}
          motionCenterRef={mMotionCenterRef}
          motionRightRef={mMotionRightRef}
          enterLeftRef={mEnterLeftRef}
          enterCenterRef={mEnterCenterRef}
          enterRightRef={mEnterRightRef}
        />

        {/* Scroll Discovery Indicator */}
        <div className="container hero-bottom-cue-wrap">
          <div ref={scrollCueEnterRef} className="hero-scroll-cue-enter">
            <a ref={scrollCueRef} className="hero-scroll-cue" href="#services">
              <span>
                SCROLL TO EXPLORE <ArrowDown size={13} />
              </span>
              <div className="hero-scroll-track" aria-hidden="true">
                <span ref={progressLineRef} className="hero-scroll-fill" />
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
