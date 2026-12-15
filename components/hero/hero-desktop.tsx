import type { RefObject } from "react";
import { IPadDevice, IPhoneDevice, MacBookDevice } from "@/components/hero/device-frames";
import {
  AlcoveDesktopScreen,
  ObjectsMobileScreen,
  OpsDesktopScreen,
} from "@/components/hero/hero-screens";

interface HeroDesktopStageProps {
  canvasRef: RefObject<HTMLDivElement | null>;
  anchorIpadRef: RefObject<HTMLDivElement | null>;
  anchorMacbookRef: RefObject<HTMLDivElement | null>;
  anchorIphoneRef: RefObject<HTMLDivElement | null>;
  motionIpadRef: RefObject<HTMLDivElement | null>;
  motionMacbookRef: RefObject<HTMLDivElement | null>;
  motionIphoneRef: RefObject<HTMLDivElement | null>;
}

/**
 * Desktop & Tablet composition (>= 768px):
 * Strict 3-layer isolation per showcase item:
 * 1) .hero-d-slot (responsive CSS positioning & dimensions)
 * 2) .hero-d-motion (GSAP scroll-driven transforms only)
 * 3) Device hardware shell + interior UI screen
 */
export function HeroDesktopStage({
  canvasRef,
  anchorIpadRef,
  anchorMacbookRef,
  anchorIphoneRef,
  motionIpadRef,
  motionMacbookRef,
  motionIphoneRef,
}: HeroDesktopStageProps) {
  return (
    <div ref={canvasRef} className="hero-d-canvas" aria-hidden="true">
      {/* Upper-center/right slot — Apple iPad Pro (Operations Console) */}
      <div ref={anchorIpadRef} className="hero-d-slot hero-d-slot-ipad">
        <div ref={motionIpadRef} className="hero-d-motion hero-d-motion-ipad">
          <IPadDevice>
            <OpsDesktopScreen />
          </IPadDevice>
        </div>
      </div>

      {/* Lower-middle/right slot — Apple MacBook Pro (The Alcove Website) */}
      <div ref={anchorMacbookRef} className="hero-d-slot hero-d-slot-macbook">
        <div ref={motionMacbookRef} className="hero-d-motion hero-d-motion-macbook">
          <MacBookDevice>
            <AlcoveDesktopScreen />
          </MacBookDevice>
        </div>
      </div>

      {/* Front-right foreground slot — Apple iPhone 16 Pro (Objects Storefront) */}
      <div ref={anchorIphoneRef} className="hero-d-slot hero-d-slot-iphone">
        <div ref={motionIphoneRef} className="hero-d-motion hero-d-motion-iphone">
          <IPhoneDevice>
            <ObjectsMobileScreen />
          </IPhoneDevice>
        </div>
      </div>
    </div>
  );
}
