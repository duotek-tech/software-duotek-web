/* eslint-disable @next/next/no-img-element */
/**
 * Interior UI screens for desktop hardware devices and mobile responsive phone views.
 * Separated from device geometry and positioning so screen layout never distorts hardware frames.
 */

export function AlcoveDesktopScreen() {
  return (
    <div className="screen-alcove-desktop">
      <div className="ui-web-nav">
        <b>THE ALCOVE</b>
        <div className="ui-web-links">
          <span>Residences</span>
          <span>Architecture</span>
          <span>Experiences</span>
        </div>
        <span className="ui-web-cta-pill">Reserve Suite</span>
      </div>

      <div className="ui-web-hero-grid">
        <div className="ui-web-hero-copy">
          <small>DUBAI COASTLINE · CONCEPT FLAGSHIP</small>
          <strong>Stone, Light &amp; Quiet Architecture.</strong>
          <p>
            Editorial hospitality websites engineered for spatial clarity and direct suite reservations.
          </p>
          <div className="ui-web-actions">
            <span className="ui-web-btn-dark">Explore Suites →</span>
            <span className="ui-web-btn-link">Private Viewing</span>
          </div>
        </div>
        <div className="ui-web-photo">
          <img
            src="/images/hero-panel-arch-480.webp"
            srcSet="/images/hero-panel-arch-480.webp 480w, /images/hero-panel-arch.webp 1024w"
            sizes="220px"
            width={480}
            height={270}
            alt=""
            loading="eager"
            decoding="async"
          />
        </div>
      </div>

      <div className="ui-web-footer-strip">
        <span>01 // COURTYARD</span>
        <span>02 // WELLNESS</span>
        <span>03 // RESIDENCES</span>
      </div>
    </div>
  );
}

export function OpsDesktopScreen() {
  return (
    <div className="ui-dash-shell">
      <aside className="ui-dash-sidebar">
        <div className="ui-dash-brand">
          <i />
          <span>DUOTEK OPS</span>
        </div>
        <span className="is-active">Overview</span>
        <span>Workspaces</span>
        <span>Bookings</span>
        <span>Clients</span>
        <span>Invoices</span>
        <span>API Health</span>
      </aside>

      <div className="ui-dash-main">
        <div className="ui-dash-topbar">
          <div>
            <b>Operations Console</b>
            <small>UAE ENTERPRISE WORKFLOWS</small>
          </div>
          <span className="ui-dash-status">LIVE SYNC</span>
        </div>

        <div className="ui-dash-kpis">
          <div>
            <small>ACTIVE WORKFLOWS</small>
            <b>18 Modules</b>
          </div>
          <div>
            <small>APPROVAL QUEUE</small>
            <b>04 Pending</b>
          </div>
          <div>
            <small>REGION</small>
            <b>UAE / DXB</b>
          </div>
        </div>

        <div className="ui-dash-chart-box">
          <div className="ui-dash-chart-head">
            <span>Weekly Throughput</span>
            <small>MON — SUN</small>
          </div>
          <svg viewBox="0 0 280 64" className="ui-dash-svg">
            <path
              d="M0 50 C35 45, 56 30, 86 34 C116 38, 138 15, 172 19 C206 23, 234 9, 280 12"
              fill="none"
              stroke="#EF5B24"
              strokeWidth="2.4"
            />
            <path
              d="M0 50 C35 45, 56 30, 86 34 C116 38, 138 15, 172 19 C206 23, 234 9, 280 12 L280 64 L0 64 Z"
              fill="rgba(239,91,36,0.18)"
            />
          </svg>
        </div>

        <div className="ui-dash-table">
          <div className="ui-dash-tr head">
            <span>TASK</span>
            <span>MODULE</span>
            <span>STAGE</span>
          </div>
          <div className="ui-dash-tr">
            <span>#408</span>
            <span>Portal Authentication</span>
            <b>Active</b>
          </div>
          <div className="ui-dash-tr">
            <span>#409</span>
            <span>Checkout Settlement API</span>
            <b>Review</b>
          </div>
          <div className="ui-dash-tr">
            <span>#410</span>
            <span>Headless CMS Pipeline</span>
            <b>Ready</b>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ObjectsMobileScreen() {
  return (
    <div className="screen-iphone-app screen-objects">
      <div className="ui-mob-appbar">
        <span>←</span>
        <b>OBJECTS</b>
        <span className="ui-mob-bag">2</span>
      </div>

      <div className="ui-mob-media">
        <img
          src="/images/hero-panel-craft-320.webp"
          srcSet="/images/hero-panel-craft-320.webp 320w, /images/hero-panel-craft.webp 720w"
          sizes="(max-width: 767px) 150px, 165px"
          width={320}
          height={427}
          alt=""
          loading="eager"
          decoding="async"
          fetchPriority="high"
        />
        <div className="ui-mob-dots">
          <i className="is-on" />
          <i />
          <i />
        </div>
      </div>

      <div className="ui-mob-controls">
        <div className="ui-mob-title-row">
          <div>
            <small>MATTE STONEWARE</small>
            <strong>Terracotta Vessel</strong>
          </div>
          <b>AED 420</b>
        </div>

        <div className="ui-mob-variants">
          <span className="is-selected">Burnt Clay</span>
          <span>Limestone</span>
        </div>

        <div className="ui-mob-cta-row">
          <span className="ui-mob-qty">− 1 +</span>
          <span className="ui-mob-add">Add to Bag</span>
        </div>
      </div>

      <div className="ui-mob-tabbar">
        <span className="is-active">Home</span>
        <span>Catalog</span>
        <span>Saved</span>
        <span>Account</span>
      </div>
    </div>
  );
}

/** Genuine mobile-responsive layout for The Alcove website inside an iPhone screen */
export function AlcoveMobileScreen() {
  return (
    <div className="screen-iphone-app screen-alcove-mobile">
      <div className="mob-web-topbar">
        <b>THE ALCOVE</b>
        <span className="mob-web-menu" aria-hidden="true">
          <i />
          <i />
        </span>
      </div>

      <div className="mob-web-photo">
        <img
          src="/images/hero-panel-arch-480.webp"
          srcSet="/images/hero-panel-arch-480.webp 480w, /images/hero-panel-arch.webp 1024w"
          sizes="160px"
          width={480}
          height={270}
          alt=""
          loading="eager"
          decoding="async"
        />
      </div>

      <div className="mob-web-body">
        <small>DUBAI COASTLINE</small>
        <strong>Stone, Light &amp; Quiet Architecture.</strong>
        <p>Hospitality architecture engineered for direct bookings.</p>
        <div className="mob-web-actions">
          <span className="mob-web-cta">Explore Suites →</span>
          <span className="mob-web-reserve">Reserve</span>
        </div>
      </div>

      <div className="mob-web-foot">
        <span>01 // COURTYARD</span>
        <span>02 // WELLNESS</span>
      </div>
    </div>
  );
}

/** Genuine mobile-responsive layout for Duotek Operations Console inside an iPhone screen */
export function OpsMobileScreen() {
  return (
    <div className="screen-iphone-app screen-ops-mobile">
      <div className="mob-ops-head">
        <div>
          <small>DUOTEK OPS</small>
          <b>Operations</b>
        </div>
        <span className="mob-ops-badge">LIVE</span>
      </div>

      <div className="mob-ops-kpis">
        <div>
          <small>MODULES</small>
          <b>18</b>
        </div>
        <div>
          <small>PENDING</small>
          <b>04</b>
        </div>
      </div>

      <div className="mob-ops-chart">
        <div className="mob-ops-chart-top">
          <span>Throughput</span>
          <small>DXB</small>
        </div>
        <svg viewBox="0 0 180 42" className="mob-ops-svg">
          <path
            d="M0 34 C28 30, 48 18, 76 22 C104 26, 126 10, 180 8"
            fill="none"
            stroke="#EF5B24"
            strokeWidth="2.2"
          />
          <path
            d="M0 34 C28 30, 48 18, 76 22 C104 26, 126 10, 180 8 L180 42 L0 42 Z"
            fill="rgba(239,91,36,0.22)"
          />
        </svg>
      </div>

      <div className="mob-ops-list">
        <div>
          <span>Portal Auth</span>
          <b>Active</b>
        </div>
        <div>
          <span>Settlement API</span>
          <b>Review</b>
        </div>
        <div>
          <span>CMS Pipeline</span>
          <b>Ready</b>
        </div>
      </div>
    </div>
  );
}
