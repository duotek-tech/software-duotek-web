import type { RefObject } from "react";
import { MobileSurface } from "@/components/hero/device-frames";
import {
  AlcoveMobileScreen,
  ObjectsMobileScreen,
  OpsMobileScreen,
} from "@/components/hero/hero-screens";

interface HeroMobileStageProps {
  canvasRef: RefObject<HTMLDivElement | null>;
  anchorLeftRef: RefObject<HTMLDivElement | null>;
  anchorCenterRef: RefObject<HTMLDivElement | null>;
  anchorRightRef: RefObject<HTMLDivElement | null>;
  motionLeftRef: RefObject<HTMLDivElement | null>;
  motionCenterRef: RefObject<HTMLDivElement | null>;
  motionRightRef: RefObject<HTMLDivElement | null>;
}

/**
 * Mobile composition (< 768px):
 * Three genuinely mobile-responsive floating surfaces (website, native app, operations software)
 * with subtle 3D slab depth and zero physical hardware bodies.
 */
export function HeroMobileStage({
  canvasRef,
  anchorLeftRef,
  anchorCenterRef,
  anchorRightRef,
  motionLeftRef,
  motionCenterRef,
  motionRightRef,
}: HeroMobileStageProps) {
  return (
    <div ref={canvasRef} className="hero-m-canvas" aria-hidden="true">
      {/* Left floating mobile surface — Responsive Mobile Website */}
      <div ref={anchorLeftRef} className="hero-m-slot hero-m-slot-left">
        <div ref={motionLeftRef} className="hero-m-motion hero-m-motion-left">
          <MobileSurface>
            <AlcoveMobileScreen />
          </MobileSurface>
        </div>
      </div>

      {/* Center foreground primary mobile surface — Native Mobile App */}
      <div ref={anchorCenterRef} className="hero-m-slot hero-m-slot-center">
        <div ref={motionCenterRef} className="hero-m-motion hero-m-motion-center">
          <MobileSurface>
            <ObjectsMobileScreen />
          </MobileSurface>
        </div>
      </div>

      {/* Right floating mobile surface — Responsive Mobile Software */}
      <div ref={anchorRightRef} className="hero-m-slot hero-m-slot-right">
        <div ref={motionRightRef} className="hero-m-motion hero-m-motion-right">
          <MobileSurface>
            <OpsMobileScreen />
          </MobileSurface>
        </div>
      </div>
    </div>
  );
}
