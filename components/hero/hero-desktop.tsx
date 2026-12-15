import type { RefObject } from "react";
import { MobileSurface, OpsSurface, WebsiteSurface } from "@/components/hero/device-frames";
import {
  AlcoveDesktopScreen,
  ObjectsMobileScreen,
  OpsDesktopScreen,
} from "@/components/hero/hero-screens";

interface HeroDesktopStageProps {
  canvasRef: RefObject<HTMLDivElement | null>;
  anchorOpsRef: RefObject<HTMLDivElement | null>;
  anchorWebRef: RefObject<HTMLDivElement | null>;
  anchorMobRef: RefObject<HTMLDivElement | null>;
  motionOpsRef: RefObject<HTMLDivElement | null>;
  motionWebRef: RefObject<HTMLDivElement | null>;
  motionMobRef: RefObject<HTMLDivElement | null>;
}

/**
 * Desktop & Tablet floating surfaces composition (>= 768px):
 * 1) .hero-d-slot (normalized layout anchors & dimensions)
 * 2) .hero-d-motion (GSAP coordinated ScrollTrigger transforms)
 * 3) Architectural 3D floating surfaces preserving 16:10, 4:3, and 9:19 UI ratios
 */
export function HeroDesktopStage({
  canvasRef,
  anchorOpsRef,
  anchorWebRef,
  anchorMobRef,
  motionOpsRef,
  motionWebRef,
  motionMobRef,
}: HeroDesktopStageProps) {
  return (
    <div ref={canvasRef} className="hero-d-canvas" aria-hidden="true">
      {/* Upper-right floating surface — Business Software Operations Console */}
      <div ref={anchorOpsRef} className="hero-d-slot hero-d-slot-ops">
        <div ref={motionOpsRef} className="hero-d-motion hero-d-motion-ops">
          <OpsSurface>
            <OpsDesktopScreen />
          </OpsSurface>
        </div>
      </div>

      {/* Lower-center floating surface — The Alcove Flagship Website */}
      <div ref={anchorWebRef} className="hero-d-slot hero-d-slot-web">
        <div ref={motionWebRef} className="hero-d-motion hero-d-motion-web">
          <WebsiteSurface>
            <AlcoveDesktopScreen />
          </WebsiteSurface>
        </div>
      </div>

      {/* Front-right foreground floating surface — Objects Mobile App */}
      <div ref={anchorMobRef} className="hero-d-slot hero-d-slot-mob">
        <div ref={motionMobRef} className="hero-d-motion hero-d-motion-mob">
          <MobileSurface>
            <ObjectsMobileScreen />
          </MobileSurface>
        </div>
      </div>
    </div>
  );
}
