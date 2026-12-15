import type { RefObject } from "react";
import { IPhoneDevice } from "@/components/hero/device-frames";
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
 * Displays three iPhone-framed mobile interfaces only (website, native app, software),
 * stacked in a crisp cascading triptych below the editorial lockup with zero MacBook/iPad clutter.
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
      {/* Left cascade iPhone — Genuine responsive mobile website */}
      <div ref={anchorLeftRef} className="hero-m-slot hero-m-slot-left">
        <div ref={motionLeftRef} className="hero-m-motion hero-m-motion-left">
          <IPhoneDevice>
            <AlcoveMobileScreen />
          </IPhoneDevice>
        </div>
      </div>

      {/* Center foreground primary iPhone — Native mobile app */}
      <div ref={anchorCenterRef} className="hero-m-slot hero-m-slot-center">
        <div ref={motionCenterRef} className="hero-m-motion hero-m-motion-center">
          <IPhoneDevice>
            <ObjectsMobileScreen />
          </IPhoneDevice>
        </div>
      </div>

      {/* Right cascade iPhone — Genuine responsive mobile operations software */}
      <div ref={anchorRightRef} className="hero-m-slot hero-m-slot-right">
        <div ref={motionRightRef} className="hero-m-motion hero-m-motion-right">
          <IPhoneDevice>
            <OpsMobileScreen />
          </IPhoneDevice>
        </div>
      </div>
    </div>
  );
}
