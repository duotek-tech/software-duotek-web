import type { ReactNode } from "react";

interface DeviceProps {
  children: ReactNode;
  className?: string;
}

/**
 * Realistic Apple MacBook Pro hardware shell:
 * Enforces 16:10 landscape Retina screen aspect ratio decoupled from interior UI height.
 */
export function MacBookDevice({ children, className = "" }: DeviceProps) {
  return (
    <div className={`hw-device hw-macbook ${className}`}>
      <div className="hw-mbp-lid">
        <div className="hw-mbp-bezel">
          <div className="hw-mbp-notch" aria-hidden="true">
            <span className="hw-mbp-lens" />
          </div>
          <div className="hw-mbp-screen">{children}</div>
        </div>
      </div>

      <div className="hw-mbp-body" aria-hidden="true">
        <div className="hw-mbp-hinge" />
        <div className="hw-mbp-deck">
          <div className="hw-mbp-speaker hw-mbp-speaker-l" />
          <div className="hw-mbp-keyboard">
            <span />
            <span />
            <span />
            <span />
            <span className="is-spacebar" />
          </div>
          <div className="hw-mbp-speaker hw-mbp-speaker-r" />
          <div className="hw-mbp-trackpad" />
        </div>
        <div className="hw-mbp-lip" />
      </div>
    </div>
  );
}

/**
 * Realistic Apple iPad Pro Space Black hardware shell:
 * Enforces 4:3 landscape tablet screen aspect ratio with slim machined bezels & landscape camera.
 */
export function IPadDevice({ children, className = "" }: DeviceProps) {
  return (
    <div className={`hw-device hw-ipad ${className}`}>
      <span className="hw-ipad-btn hw-ipad-btn-power" aria-hidden="true" />
      <span className="hw-ipad-btn hw-ipad-btn-vol1" aria-hidden="true" />
      <span className="hw-ipad-btn hw-ipad-btn-vol2" aria-hidden="true" />
      <div className="hw-ipad-bezel">
        <div className="hw-ipad-camera" aria-hidden="true">
          <i />
        </div>
        <div className="hw-ipad-screen">{children}</div>
      </div>
    </div>
  );
}

/**
 * Realistic Apple iPhone 16 Pro Space Black Titanium hardware shell:
 * Enforces 9:19.2 portrait Super Retina display with Dynamic Island, side hardware buttons & home bar.
 */
export function IPhoneDevice({ children, className = "" }: DeviceProps) {
  return (
    <div className={`hw-device hw-iphone ${className}`}>
      <span className="hw-iphone-btn hw-iphone-btn-action" aria-hidden="true" />
      <span className="hw-iphone-btn hw-iphone-btn-volup" aria-hidden="true" />
      <span className="hw-iphone-btn hw-iphone-btn-voldown" aria-hidden="true" />
      <span className="hw-iphone-btn hw-iphone-btn-power" aria-hidden="true" />

      <div className="hw-iphone-bezel">
        <div className="hw-iphone-screen">
          <div className="hw-iphone-statusbar" aria-hidden="true">
            <span>9:41</span>
            <span className="hw-iphone-island">
              <i />
            </span>
            <span className="hw-iphone-signals">
              <i />
              <i />
              <i />
            </span>
          </div>
          <div className="hw-iphone-content">{children}</div>
          <div className="hw-iphone-homebar" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
