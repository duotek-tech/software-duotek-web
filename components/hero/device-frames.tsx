import type { ReactNode } from "react";

interface SurfaceProps {
  children: ReactNode;
  className?: string;
}

/**
 * Architectural floating digital surface for the desktop flagship website (16:10 ratio).
 * Features refined glass sheen, chamfered rim catchlight, and slab thickness without hardware bezels.
 */
export function WebsiteSurface({ children, className = "" }: SurfaceProps) {
  return (
    <div className={`surface-frame surface-website ${className}`}>
      <div className="surface-edge" aria-hidden="true" />
      <div className="surface-viewport surface-viewport-web">{children}</div>
    </div>
  );
}

/**
 * Architectural floating digital surface for the business software console (4:3 ratio).
 * Uses dark satin anodized edges, subtle amber catchlight, and calibrated spatial depth.
 */
export function OpsSurface({ children, className = "" }: SurfaceProps) {
  return (
    <div className={`surface-frame surface-ops ${className}`}>
      <div className="surface-edge" aria-hidden="true" />
      <div className="surface-viewport surface-viewport-ops">{children}</div>
    </div>
  );
}

/**
 * Architectural floating mobile digital surface (9:19 portrait ratio).
 * Renders sleek status indicators cleanly inside the screen chrome without physical phone bodies.
 */
export function MobileSurface({ children, className = "" }: SurfaceProps) {
  return (
    <div className={`surface-frame surface-mobile ${className}`}>
      <div className="surface-edge" aria-hidden="true" />
      <div className="surface-viewport surface-viewport-mobile">
        <div className="surface-mob-statusbar" aria-hidden="true">
          <span>9:41</span>
          <span className="surface-mob-signals">
            <i />
            <i />
            <i />
          </span>
        </div>
        <div className="surface-mob-body">{children}</div>
        <div className="surface-mob-indicator" aria-hidden="true" />
      </div>
    </div>
  );
}
