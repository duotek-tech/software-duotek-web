"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { track } from "@/lib/analytics";
import { HeroDesktopStage } from "@/components/hero/hero-desktop";
import { HeroMobileStage } from "@/components/hero/hero-mobile";

gsap.registerPlugin(ScrollTrigger);

export function HeroStage() {
  const runwayRef = useRef<HTMLElement>(null);
  const metaRef = useRef<HTMLSpanElement>(null);
  const displayTypeRef = useRef<HTMLHeadingElement>(null);
  const copyLockupRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLAnchorElement>(null);
  const progressLineRef = useRef<HTMLSpanElement>(null);

  // Desktop & Tablet (>= 768px) refs: isolated Layout Anchor vs GSAP Motion Wrapper
  const dCanvasRef = useRef<HTMLDivElement>(null);
  const dAnchorOpsRef = useRef<HTMLDivElement>(null);
  const dAnchorWebRef = useRef<HTMLDivElement>(null);
  const dAnchorMobRef = useRef<HTMLDivElement>(null);
  const dMotionOpsRef = useRef<HTMLDivElement>(null);
  const dMotionWebRef = useRef<HTMLDivElement>(null);
  const dMotionMobRef = useRef<HTMLDivElement>(null);

  // Mobile (< 768px) refs: 3 responsive mobile-only surfaces
  const mCanvasRef = useRef<HTMLDivElement>(null);
  const mAnchorLeftRef = useRef<HTMLDivElement>(null);
  const mAnchorCenterRef = useRef<HTMLDivElement>(null);
  const mAnchorRightRef = useRef<HTMLDivElement>(null);
  const mMotionLeftRef = useRef<HTMLDivElement>(null);
  const mMotionCenterRef = useRef<HTMLDivElement>(null);
  const mMotionRightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const runway = runwayRef.current;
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
     * Coordinated State C triangular layout calculator using actual rendered device dimensions.
     * Guarantees consistent edge-to-edge gutters, centered visual weight, and zero extreme-edge isolation.
     */
    const getCoordinatedTriangle = (isTablet: boolean) => {
      const cw = dCanvas.clientWidth;
      const ch = dCanvas.clientHeight;
      const scaleWeb = isTablet ? 0.9 : 0.94;
      const scaleOps = isTablet ? 0.9 : 0.94;
      const scaleMob = isTablet ? 0.95 : 0.98;

      const wWeb = dAnchorWeb.offsetWidth * scaleWeb;
      const hWeb = dAnchorWeb.offsetHeight * scaleWeb;
      const wOps = dAnchorOps.offsetWidth * scaleOps;
      const hOps = dAnchorOps.offsetHeight * scaleOps;
      const wMob = dAnchorMob.offsetWidth * scaleMob;
      const hMob = dAnchorMob.offsetHeight * scaleMob;

      const gutter = Math.max(24, Math.min(cw, ch) * 0.055);
      const opsOffsetX = Math.min(cw * 0.1, wWeb * 0.28);

      // Build tight local triangle bounds
      const rawWebL = 0;
      const rawOpsL = opsOffsetX;
      const rawMobL = Math.max(rawWebL + wWeb, rawOpsL + wOps) + gutter * (isTablet ? 0.85 : 1.05);
      const totalSpanW = rawMobL + wMob;

      // Center triangle horizontally inside the showcase canvas
      const startX = Math.max(cw * 0.04, (cw - totalSpanW) / 2);

      // Vertical coordinates respecting edge gutter & viewport bottom margin
      const webTop = Math.max(ch * 0.04, (ch - (hWeb + hOps + gutter)) * 0.42);
      const opsTop = Math.min(ch - hOps - ch * 0.03, webTop + hWeb + gutter);
      const mobTop = Math.max(ch * 0.1, (webTop + hWeb * 0.5 + opsTop) * 0.5 - hMob * 0.44);

      const toDelta = (anchor: HTMLElement, targetLeft: number, targetTop: number) => ({
        dx: targetLeft + anchor.offsetWidth / 2 - (anchor.offsetLeft + anchor.offsetWidth / 2),
        dy: targetTop + anchor.offsetHeight / 2 - (anchor.offsetTop + anchor.offsetHeight / 2),
      });

      const webAnchorW = dAnchorWeb.offsetWidth;
      const webAnchorH = dAnchorWeb.offsetHeight;
      const opsAnchorW = dAnchorOps.offsetWidth;
      const opsAnchorH = dAnchorOps.offsetHeight;
      const mobAnchorW = dAnchorMob.offsetWidth;
      const mobAnchorH = dAnchorMob.offsetHeight;

      return {
        web: toDelta(
          dAnchorWeb,
          startX + rawWebL - (webAnchorW - wWeb) / 2,
          webTop - (webAnchorH - hWeb) / 2
        ),
        ops: toDelta(
          dAnchorOps,
          startX + rawOpsL - (opsAnchorW - wOps) / 2,
          opsTop - (opsAnchorH - hOps) / 2
        ),
        mob: toDelta(
          dAnchorMob,
          startX + rawMobL - (mobAnchorW - wMob) / 2,
          mobTop - (mobAnchorH - hMob) / 2
        ),
        scaleWeb,
        scaleOps,
        scaleMob,
      };
    };

    const getMobileSlot = (
      anchor: HTMLElement,
      centerXRatio: number,
      topOffsetRatio: number
    ) => ({
      dx: mCanvas.clientWidth * centerXRatio - (anchor.offsetLeft + anchor.offsetWidth / 2),
      dy: mCanvas.clientHeight * topOffsetRatio - anchor.offsetTop,
    });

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

      // 1. Desktop (>= 1024px): Coordinated State A -> B -> C (Triangle) -> D
      mm.add("(min-width: 1024px)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: runway,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.45,
            invalidateOnRefresh: true,
          },
        });

        tl.to(progressLineRef.current, { scaleX: 1, duration: 1 }, 0);

        // State A -> State B (0% -> 28%): Copy fades, headline glides up, surfaces open in 3D
        tl.fromTo(
          copyLockupRef.current,
          { y: 0, opacity: 1 },
          { y: -42, opacity: 0, duration: 0.22 },
          0.02
        );
        tl.fromTo(
          [metaRef.current, scrollCueRef.current],
          { opacity: 1 },
          { opacity: 0, duration: 0.16 },
          0.08
        );
        tl.fromTo(
          displayTypeRef.current,
          { y: 0, scale: 1, opacity: 1 },
          { y: -140, scale: 1.05, opacity: 0, duration: 0.3 },
          0.14
        );

        // Controlled intermediate 3D rotation & separation (State B)
        tl.fromTo(
          dMotionOps,
          { x: 0, y: 0, z: -40, rotateX: 5, rotateY: -10, rotateZ: -2, scale: 1 },
          {
            x: () => getCoordinatedTriangle(false).ops.dx * 0.48,
            y: () => getCoordinatedTriangle(false).ops.dy * 0.4,
            z: 20,
            rotateX: 7,
            rotateY: 10,
            rotateZ: -3,
            scale: 0.98,
            duration: 0.28,
          },
          0
        );
        tl.fromTo(
          dMotionWeb,
          { x: 0, y: 0, z: 35, rotateX: 4, rotateY: -6, rotateZ: 1.2, scale: 1 },
          {
            x: () => getCoordinatedTriangle(false).web.dx * 0.48,
            y: () => getCoordinatedTriangle(false).web.dy * 0.5,
            z: 95,
            rotateX: 7,
            rotateY: -12,
            rotateZ: -2,
            scale: 0.97,
            duration: 0.28,
          },
          0
        );
        tl.fromTo(
          dMotionMob,
          { x: 0, y: 0, z: 95, rotateX: 3.5, rotateY: -9, rotateZ: 3, scale: 1 },
          {
            x: () => getCoordinatedTriangle(false).mob.dx * 0.48,
            y: () => getCoordinatedTriangle(false).mob.dy * 0.45,
            z: 165,
            rotateX: -6,
            rotateY: 11,
            rotateZ: 4,
            scale: 1.02,
            duration: 0.28,
          },
          0
        );

        // State C (28% -> 58%): Full triangular diagonal showcase cleanly resolved before 60%
        tl.to(
          dMotionWeb,
          {
            x: () => getCoordinatedTriangle(false).web.dx,
            y: () => getCoordinatedTriangle(false).web.dy,
            z: 0,
            rotateX: 0,
            rotateY: 0,
            rotateZ: 0,
            scale: () => getCoordinatedTriangle(false).scaleWeb,
            duration: 0.3,
          },
          0.28
        );
        tl.to(
          dMotionOps,
          {
            x: () => getCoordinatedTriangle(false).ops.dx,
            y: () => getCoordinatedTriangle(false).ops.dy,
            z: 0,
            rotateX: 0,
            rotateY: 0,
            rotateZ: 0,
            scale: () => getCoordinatedTriangle(false).scaleOps,
            duration: 0.3,
          },
          0.28
        );
        tl.to(
          dMotionMob,
          {
            x: () => getCoordinatedTriangle(false).mob.dx,
            y: () => getCoordinatedTriangle(false).mob.dy,
            z: 0,
            rotateX: 0,
            rotateY: 0,
            rotateZ: 0,
            scale: () => getCoordinatedTriangle(false).scaleMob,
            duration: 0.3,
          },
          0.28
        );

        // Subtle showcase settle (58% -> 68%) then coordinated State D exit (68% -> 100%)
        tl.to(
          [dMotionWeb, dMotionMob, dMotionOps],
          {
            y: "-=210",
            stagger: 0.025,
            duration: 0.295,
          },
          0.68
        );
      });

      // 2. Tablet (768px - 1023px): Independently computed triangular showcase
      mm.add("(min-width: 768px) and (max-width: 1023px)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: runway,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.45,
            invalidateOnRefresh: true,
          },
        });

        tl.to(progressLineRef.current, { scaleX: 1, duration: 1 }, 0);
        tl.fromTo(
          copyLockupRef.current,
          { y: 0, opacity: 1 },
          { y: -36, opacity: 0, duration: 0.24 },
          0.03
        );
        tl.fromTo(
          [metaRef.current, scrollCueRef.current],
          { opacity: 1 },
          { opacity: 0, duration: 0.18 },
          0.1
        );
        tl.fromTo(
          displayTypeRef.current,
          { y: 0, opacity: 1 },
          { y: -110, opacity: 0, duration: 0.32 },
          0.18
        );

        tl.fromTo(
          dMotionOps,
          { x: 0, y: 0, z: -28, rotateX: 4, rotateY: -8, rotateZ: -2, scale: 1 },
          {
            x: () => getCoordinatedTriangle(true).ops.dx * 0.48,
            y: () => getCoordinatedTriangle(true).ops.dy * 0.4,
            z: 15,
            rotateX: 7,
            rotateY: 10,
            rotateZ: -3,
            duration: 0.28,
          },
          0
        );
        tl.fromTo(
          dMotionWeb,
          { x: 0, y: 0, z: 25, rotateX: 3.5, rotateY: -5, rotateZ: 1.2, scale: 1 },
          {
            x: () => getCoordinatedTriangle(true).web.dx * 0.48,
            y: () => getCoordinatedTriangle(true).web.dy * 0.48,
            z: 75,
            rotateX: 6,
            rotateY: -10,
            rotateZ: -2,
            duration: 0.28,
          },
          0
        );
        tl.fromTo(
          dMotionMob,
          { x: 0, y: 0, z: 75, rotateX: 3, rotateY: -7, rotateZ: 2.5, scale: 1 },
          {
            x: () => getCoordinatedTriangle(true).mob.dx * 0.48,
            y: () => getCoordinatedTriangle(true).mob.dy * 0.45,
            z: 130,
            rotateX: -5,
            rotateY: 10,
            rotateZ: 3.5,
            duration: 0.28,
          },
          0
        );

        tl.to(
          dMotionWeb,
          {
            x: () => getCoordinatedTriangle(true).web.dx,
            y: () => getCoordinatedTriangle(true).web.dy,
            z: 0,
            rotateX: 0,
            rotateY: 0,
            rotateZ: 0,
            scale: () => getCoordinatedTriangle(true).scaleWeb,
            duration: 0.3,
          },
          0.28
        );
        tl.to(
          dMotionOps,
          {
            x: () => getCoordinatedTriangle(true).ops.dx,
            y: () => getCoordinatedTriangle(true).ops.dy,
            z: 0,
            rotateX: 0,
            rotateY: 0,
            rotateZ: 0,
            scale: () => getCoordinatedTriangle(true).scaleOps,
            duration: 0.3,
          },
          0.28
        );
        tl.to(
          dMotionMob,
          {
            x: () => getCoordinatedTriangle(true).mob.dx,
            y: () => getCoordinatedTriangle(true).mob.dy,
            z: 0,
            rotateX: 0,
            rotateY: 0,
            rotateZ: 0,
            scale: () => getCoordinatedTriangle(true).scaleMob,
            duration: 0.3,
          },
          0.28
        );

        tl.to(
          [dMotionWeb, dMotionMob, dMotionOps],
          { y: "-=180", stagger: 0.025, duration: 0.295 },
          0.68
        );
      });

      // 3. Mobile (< 768px): Compact coordinated 3-surface motion
      mm.add("(max-width: 767px)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: runway,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.4,
            invalidateOnRefresh: true,
          },
        });

        tl.to(progressLineRef.current, { scaleX: 1, duration: 1 }, 0);
        tl.fromTo(
          copyLockupRef.current,
          { y: 0, opacity: 1 },
          { y: -28, opacity: 0, duration: 0.24 },
          0.03
        );
        tl.fromTo(
          [metaRef.current, scrollCueRef.current],
          { opacity: 1 },
          { opacity: 0, duration: 0.18 },
          0.1
        );
        tl.fromTo(
          displayTypeRef.current,
          { y: 0, opacity: 1 },
          { y: -56, opacity: 0, duration: 0.3 },
          0.18
        );

        tl.fromTo(
          mMotionLeft,
          { x: 0, y: 0, z: -20, rotateX: 3, rotateY: 8, rotateZ: -4.5, scale: 1 },
          {
            x: () => -mCanvas.clientWidth * 0.03,
            y: () => -mCanvas.clientHeight * 0.14,
            z: 25,
            rotateX: 6,
            rotateY: 13,
            rotateZ: -7,
            duration: 0.35,
          },
          0
        );
        tl.fromTo(
          mMotionCenter,
          { x: 0, y: 0, z: 75, rotateX: 2, rotateY: 0, rotateZ: 0, scale: 1 },
          {
            x: 0,
            y: () => -mCanvas.clientHeight * 0.22,
            z: 120,
            rotateX: -5,
            rotateY: -6,
            rotateZ: 2,
            scale: 1.05,
            duration: 0.35,
          },
          0
        );
        tl.fromTo(
          mMotionRight,
          { x: 0, y: 0, z: -20, rotateX: 3, rotateY: -8, rotateZ: 4.5, scale: 1 },
          {
            x: () => mCanvas.clientWidth * 0.03,
            y: () => -mCanvas.clientHeight * 0.1,
            z: 25,
            rotateX: 6,
            rotateY: -13,
            rotateZ: 7,
            duration: 0.35,
          },
          0
        );

        tl.to(
          mMotionCenter,
          {
            x: () => getMobileSlot(mAnchorCenter, 0.5, -0.25).dx,
            y: () => getMobileSlot(mAnchorCenter, 0.5, -0.25).dy,
            z: 35,
            rotateX: 0,
            rotateY: 0,
            rotateZ: 0,
            scale: 1.06,
            duration: 0.35,
          },
          0.35
        );
        tl.to(
          mMotionLeft,
          {
            x: () => getMobileSlot(mAnchorLeft, 0.21, -0.05).dx,
            y: () => getMobileSlot(mAnchorLeft, 0.21, -0.05).dy,
            z: 0,
            rotateX: 0,
            rotateY: 0,
            rotateZ: -2.5,
            scale: 0.98,
            duration: 0.35,
          },
          0.35
        );
        tl.to(
          mMotionRight,
          {
            x: () => getMobileSlot(mAnchorRight, 0.79, -0.05).dx,
            y: () => getMobileSlot(mAnchorRight, 0.79, -0.05).dy,
            z: 0,
            rotateX: 0,
            rotateY: 0,
            rotateZ: 2.5,
            scale: 0.98,
            duration: 0.35,
          },
          0.35
        );

        tl.to(
          [mMotionCenter, mMotionLeft, mMotionRight],
          { y: "-=120", duration: 0.3 },
          0.7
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
      <div className="hero-sticky-stage">
        <div className="hero-stage-grid-bg" aria-hidden="true" />

        {/* Editorial Headline & CTA Block */}
        <div className="container hero-layout-grid">
          <div className="hero-editorial-stack">
            <span ref={metaRef} className="hero-studio-eyebrow">
              INDEPENDENT DIGITAL STUDIO · DUBAI, UAE
            </span>

            <h1 ref={displayTypeRef} className="hero-build-different">
              <span>BUILD</span>
              <span>DIFFERENT.</span>
            </h1>

            <div ref={copyLockupRef} className="hero-commercial-lockup">
              <p className="hero-claim-line">
                <span>Design with intent.</span>{" "}
                <em>Build without limits.</em>
              </p>
              <p className="hero-subcopy">
                We design and engineer websites, mobile applications and custom
                software for ambitious businesses in Dubai and beyond.
              </p>
              <div className="hero-cta-row">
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
        />

        {/* Scroll Discovery Indicator */}
        <div className="container hero-bottom-cue-wrap">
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
    </section>
  );
}
