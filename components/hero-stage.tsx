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

  // Desktop & Tablet (>= 768px) refs: 3-layer separation
  const dCanvasRef = useRef<HTMLDivElement>(null);
  const dAnchorIpadRef = useRef<HTMLDivElement>(null);
  const dAnchorMacbookRef = useRef<HTMLDivElement>(null);
  const dAnchorIphoneRef = useRef<HTMLDivElement>(null);
  const dMotionIpadRef = useRef<HTMLDivElement>(null);
  const dMotionMacbookRef = useRef<HTMLDivElement>(null);
  const dMotionIphoneRef = useRef<HTMLDivElement>(null);

  // Mobile (< 768px) refs: 3 iPhone-only layers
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
    const dAnchorIpad = dAnchorIpadRef.current;
    const dAnchorMacbook = dAnchorMacbookRef.current;
    const dAnchorIphone = dAnchorIphoneRef.current;
    const dMotionIpad = dMotionIpadRef.current;
    const dMotionMacbook = dMotionMacbookRef.current;
    const dMotionIphone = dMotionIphoneRef.current;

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
      !dAnchorIpad ||
      !dAnchorMacbook ||
      !dAnchorIphone ||
      !dMotionIpad ||
      !dMotionMacbook ||
      !dMotionIphone ||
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

    // Measure invariant CSS layout anchor bounds (unaffected by inner motion transforms)
    const getDeltaToSlot = (
      canvas: HTMLElement,
      anchor: HTMLElement,
      targetCenterXRatio: number,
      targetCenterYRatio: number
    ) => {
      const cw = canvas.clientWidth;
      const ch = canvas.clientHeight;
      const ax = anchor.offsetLeft + anchor.offsetWidth / 2;
      const ay = anchor.offsetTop + anchor.offsetHeight / 2;
      return {
        dx: cw * targetCenterXRatio - ax,
        dy: ch * targetCenterYRatio - ay,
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

      // 1. Desktop (>= 1024px): MacBook Pro + iPad Pro + iPhone 16 Pro
      mm.add("(min-width: 1024px)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: runway,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.55,
            invalidateOnRefresh: true,
          },
        });

        tl.to(progressLineRef.current, { scaleX: 1, duration: 1 }, 0);

        tl.fromTo(
          copyLockupRef.current,
          { y: 0, opacity: 1 },
          { y: -52, opacity: 0, duration: 0.25 },
          0.04
        );
        tl.fromTo(
          [metaRef.current, scrollCueRef.current],
          { opacity: 1 },
          { opacity: 0, duration: 0.2 },
          0.14
        );
        tl.fromTo(
          displayTypeRef.current,
          { y: 0, scale: 1 },
          { y: -24, scale: 1.04, duration: 0.34 },
          0
        );

        // Beat 1 (0 -> 0.36): 3D depth separation & independent counter-rotations
        tl.fromTo(
          dMotionIpad,
          { x: 0, y: 0, z: -45, rotateX: 5, rotateY: -10, rotateZ: -2, scale: 1 },
          {
            x: () => -dCanvas.clientWidth * 0.19,
            y: () => dCanvas.clientHeight * 0.05,
            z: 20,
            rotateX: 9,
            rotateY: 13,
            rotateZ: -4,
            scale: 0.98,
            duration: 0.36,
          },
          0
        );
        tl.fromTo(
          dMotionMacbook,
          { x: 0, y: 0, z: 35, rotateX: 4, rotateY: -6, rotateZ: 1.2, scale: 1 },
          {
            x: () => -dCanvas.clientWidth * 0.07,
            y: () => -dCanvas.clientHeight * 0.16,
            z: 110,
            rotateX: 9,
            rotateY: -16,
            rotateZ: -3,
            scale: 1,
            duration: 0.36,
          },
          0
        );
        tl.fromTo(
          dMotionIphone,
          { x: 0, y: 0, z: 105, rotateX: 4, rotateY: -9, rotateZ: 3, scale: 1 },
          {
            x: () => -dCanvas.clientWidth * 0.04,
            y: () => -dCanvas.clientHeight * 0.04,
            z: 185,
            rotateX: -7,
            rotateY: 15,
            rotateZ: 5,
            scale: 1.03,
            duration: 0.36,
          },
          0
        );

        // Beat 2 (0.36 -> 0.70): Headline clears; hardware aligns cleanly in vertical sequence
        tl.to(
          displayTypeRef.current,
          { y: -170, scale: 1.08, opacity: 0, duration: 0.3 },
          0.34
        );

        tl.to(
          dMotionMacbook,
          {
            x: () => getDeltaToSlot(dCanvas, dAnchorMacbook, 0.33, 0.31).dx,
            y: () => getDeltaToSlot(dCanvas, dAnchorMacbook, 0.33, 0.31).dy,
            z: 0,
            rotateX: 0,
            rotateY: 0,
            rotateZ: 0,
            scale: 0.95,
            duration: 0.34,
          },
          0.36
        );
        tl.to(
          dMotionIphone,
          {
            x: () => getDeltaToSlot(dCanvas, dAnchorIphone, 0.73, 0.50).dx,
            y: () => getDeltaToSlot(dCanvas, dAnchorIphone, 0.73, 0.50).dy,
            z: 0,
            rotateX: 0,
            rotateY: 0,
            rotateZ: 0,
            scale: 1,
            duration: 0.34,
          },
          0.36
        );
        tl.to(
          dMotionIpad,
          {
            x: () => getDeltaToSlot(dCanvas, dAnchorIpad, 0.33, 0.75).dx,
            y: () => getDeltaToSlot(dCanvas, dAnchorIpad, 0.33, 0.75).dy,
            z: 0,
            rotateX: 0,
            rotateY: 0,
            rotateZ: 0,
            scale: 0.96,
            duration: 0.34,
          },
          0.36
        );

        // Beat 3 (0.70 -> 1.00): Exit upward into Services band
        tl.to(
          [dMotionMacbook, dMotionIphone, dMotionIpad],
          { y: "-=250", stagger: 0.03, duration: 0.3 },
          0.7
        );
      });

      // 2. Tablet (768px - 1023px): Intermediate balanced scaling & spacing
      mm.add("(min-width: 768px) and (max-width: 1023px)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: runway,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.55,
            invalidateOnRefresh: true,
          },
        });

        tl.to(progressLineRef.current, { scaleX: 1, duration: 1 }, 0);
        tl.fromTo(
          copyLockupRef.current,
          { y: 0, opacity: 1 },
          { y: -40, opacity: 0, duration: 0.25 },
          0.04
        );
        tl.fromTo(
          [metaRef.current, scrollCueRef.current],
          { opacity: 1 },
          { opacity: 0, duration: 0.2 },
          0.14
        );
        tl.fromTo(
          displayTypeRef.current,
          { y: 0, opacity: 1 },
          { y: -90, opacity: 0, duration: 0.32 },
          0.26
        );

        tl.fromTo(
          dMotionIpad,
          { x: 0, y: 0, z: -30, rotateX: 4, rotateY: -8, rotateZ: -2, scale: 1 },
          {
            x: () => -dCanvas.clientWidth * 0.1,
            y: () => dCanvas.clientHeight * 0.04,
            z: 15,
            rotateX: 8,
            rotateY: 11,
            rotateZ: -3.5,
            duration: 0.36,
          },
          0
        );
        tl.fromTo(
          dMotionMacbook,
          { x: 0, y: 0, z: 25, rotateX: 3.5, rotateY: -6, rotateZ: 1.2, scale: 1 },
          {
            x: () => -dCanvas.clientWidth * 0.04,
            y: () => -dCanvas.clientHeight * 0.12,
            z: 80,
            rotateX: 7,
            rotateY: -12,
            rotateZ: -2.5,
            duration: 0.36,
          },
          0
        );
        tl.fromTo(
          dMotionIphone,
          { x: 0, y: 0, z: 80, rotateX: 3, rotateY: -7, rotateZ: 2.5, scale: 1 },
          {
            x: () => -dCanvas.clientWidth * 0.03,
            y: () => -dCanvas.clientHeight * 0.05,
            z: 140,
            rotateX: -6,
            rotateY: 12,
            rotateZ: 4,
            scale: 1.02,
            duration: 0.36,
          },
          0
        );

        tl.to(
          dMotionMacbook,
          {
            x: () => getDeltaToSlot(dCanvas, dAnchorMacbook, 0.34, 0.25).dx,
            y: () => getDeltaToSlot(dCanvas, dAnchorMacbook, 0.34, 0.25).dy,
            z: 0,
            rotateX: 0,
            rotateY: 0,
            rotateZ: 0,
            scale: 0.96,
            duration: 0.34,
          },
          0.36
        );
        tl.to(
          dMotionIphone,
          {
            x: () => getDeltaToSlot(dCanvas, dAnchorIphone, 0.74, 0.49).dx,
            y: () => getDeltaToSlot(dCanvas, dAnchorIphone, 0.74, 0.49).dy,
            z: 0,
            rotateX: 0,
            rotateY: 0,
            rotateZ: 0,
            scale: 1,
            duration: 0.34,
          },
          0.36
        );
        tl.to(
          dMotionIpad,
          {
            x: () => getDeltaToSlot(dCanvas, dAnchorIpad, 0.34, 0.72).dx,
            y: () => getDeltaToSlot(dCanvas, dAnchorIpad, 0.34, 0.72).dy,
            z: 0,
            rotateX: 0,
            rotateY: 0,
            rotateZ: 0,
            scale: 0.96,
            duration: 0.34,
          },
          0.36
        );

        tl.to(
          [dMotionMacbook, dMotionIphone, dMotionIpad],
          { y: "-=210", stagger: 0.03, duration: 0.3 },
          0.7
        );
      });

      // 3. Mobile (< 768px): Dedicated animation timeline for 3 iPhone-framed mobile screens only
      mm.add("(max-width: 767px)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: runway,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
        });

        tl.to(progressLineRef.current, { scaleX: 1, duration: 1 }, 0);
        tl.fromTo(
          copyLockupRef.current,
          { y: 0, opacity: 1 },
          { y: -32, opacity: 0, duration: 0.26 },
          0.04
        );
        tl.fromTo(
          [metaRef.current, scrollCueRef.current],
          { opacity: 1 },
          { opacity: 0, duration: 0.2 },
          0.12
        );
        tl.fromTo(
          displayTypeRef.current,
          { y: 0, opacity: 1 },
          { y: -64, opacity: 0, duration: 0.3 },
          0.24
        );

        // Beat 1: Three mobile phones fan outward and pivot independently in 3D
        tl.fromTo(
          mMotionLeft,
          { x: 0, y: 0, z: -20, rotateX: 3, rotateY: 8, rotateZ: -5, scale: 1 },
          {
            x: () => -mCanvas.clientWidth * 0.04,
            y: () => -mCanvas.clientHeight * 0.14,
            z: 30,
            rotateX: 6,
            rotateY: 14,
            rotateZ: -8,
            duration: 0.36,
          },
          0
        );
        tl.fromTo(
          mMotionCenter,
          { x: 0, y: 0, z: 75, rotateX: 2, rotateY: 0, rotateZ: 0, scale: 1 },
          {
            x: 0,
            y: () => -mCanvas.clientHeight * 0.22,
            z: 130,
            rotateX: -6,
            rotateY: -8,
            rotateZ: 2.5,
            scale: 1.06,
            duration: 0.36,
          },
          0
        );
        tl.fromTo(
          mMotionRight,
          { x: 0, y: 0, z: -20, rotateX: 3, rotateY: -8, rotateZ: 5, scale: 1 },
          {
            x: () => mCanvas.clientWidth * 0.04,
            y: () => -mCanvas.clientHeight * 0.1,
            z: 30,
            rotateX: 6,
            rotateY: -14,
            rotateZ: 8,
            duration: 0.36,
          },
          0
        );

        // Beat 2: Align cleanly in upper-stage showcase safely below 64px header with center iPhone dominant
        tl.to(
          mMotionCenter,
          {
            x: () => getDeltaToSlot(mCanvas, mAnchorCenter, 0.5, 0.05).dx,
            y: () => getDeltaToSlot(mCanvas, mAnchorCenter, 0.5, 0.05).dy,
            z: 40,
            rotateX: 0,
            rotateY: 0,
            rotateZ: 0,
            scale: 1.08,
            duration: 0.34,
          },
          0.36
        );
        tl.to(
          mMotionLeft,
          {
            x: () => getDeltaToSlot(mCanvas, mAnchorLeft, 0.22, 0.26).dx,
            y: () => getDeltaToSlot(mCanvas, mAnchorLeft, 0.22, 0.26).dy,
            z: 0,
            rotateX: 0,
            rotateY: 0,
            rotateZ: -3,
            scale: 0.96,
            duration: 0.34,
          },
          0.36
        );
        tl.to(
          mMotionRight,
          {
            x: () => getDeltaToSlot(mCanvas, mAnchorRight, 0.78, 0.26).dx,
            y: () => getDeltaToSlot(mCanvas, mAnchorRight, 0.78, 0.26).dy,
            z: 0,
            rotateX: 0,
            rotateY: 0,
            rotateZ: 3,
            scale: 0.96,
            duration: 0.34,
          },
          0.36
        );

        // Beat 3: Clean upward transition toward marquee
        tl.to(
          [mMotionCenter, mMotionLeft, mMotionRight],
          { y: "-=150", duration: 0.3 },
          0.7
        );
      });
    }, runway);

    // Sync immediately with initial or restored browser scroll position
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

        {/* Left Editorial Column (Desktop/Tablet) & Top Editorial Flow (Mobile) */}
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

        {/* Independent Desktop & Tablet Apple Hardware Showcase (>= 768px) */}
        <HeroDesktopStage
          canvasRef={dCanvasRef}
          anchorIpadRef={dAnchorIpadRef}
          anchorMacbookRef={dAnchorMacbookRef}
          anchorIphoneRef={dAnchorIphoneRef}
          motionIpadRef={dMotionIpadRef}
          motionMacbookRef={dMotionMacbookRef}
          motionIphoneRef={dMotionIphoneRef}
        />

        {/* Independent Mobile iPhone-Only Showcase (< 768px) */}
        <HeroMobileStage
          canvasRef={mCanvasRef}
          anchorLeftRef={mAnchorLeftRef}
          anchorCenterRef={mAnchorCenterRef}
          anchorRightRef={mAnchorRightRef}
          motionLeftRef={mMotionLeftRef}
          motionCenterRef={mMotionCenterRef}
          motionRightRef={mMotionRightRef}
        />

        {/* Bottom Scroll Discovery Indicator */}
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
