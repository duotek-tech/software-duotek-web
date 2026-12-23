"use client";
/* eslint-disable @next/next/no-img-element */

import { useCallback, useEffect, useRef, useState, type TouchEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { services } from "@/content/services";
import { track } from "@/lib/analytics";

gsap.registerPlugin(ScrollTrigger);

interface ServiceVisualSpec {
  lead: string;
  accent: string;
  src: string;
  srcSmall: string;
  smallWidth: number;
  width: number;
  height: number;
  alt: string;
  fit?: "cover" | "contain";
  caption?: string;
}

const SERVICE_VISUALS: readonly ServiceVisualSpec[] = [
  {
    lead: "Beyond ordinary",
    accent: "websites.",
    src: "/services/service-01-website.webp",
    srcSmall: "/services/service-01-website-768.webp",
    smallWidth: 768,
    width: 1448,
    height: 1086,
    alt: "Desktop browser and mobile adaptation for The Alcove coastal residences website design and development showcase",
  },
  {
    lead: "Structured B2B",
    accent: "authority.",
    src: "/services/service-02-corporate.webp",
    srcSmall: "/services/service-02-corporate-768.webp",
    smallWidth: 768,
    width: 1448,
    height: 1086,
    alt: "Emirates Holdings corporate website concept displayed across desktop and mobile screens",
  },
  {
    lead: "Online retail built",
    accent: "to convert.",
    src: "/services/service-03-ecommerce.webp",
    srcSmall: "/services/service-03-ecommerce-768.webp",
    smallWidth: 768,
    width: 1448,
    height: 1086,
    alt: "The Alcove Store e-commerce storefront and mobile product purchasing experience",
  },
  {
    lead: "Software shaped",
    accent: "to workflow.",
    src: "/services/service-04-webapps.webp",
    srcSmall: "/services/service-04-webapps-768.webp",
    smallWidth: 768,
    width: 1448,
    height: 1086,
    alt: "WorkSpace custom web application dashboard and workflow automation mobile view",
  },
  {
    lead: "Intentional",
    accent: "digital renewal.",
    src: "/services/service-05-redesign.webp",
    srcSmall: "/services/service-05-redesign-768.webp",
    smallWidth: 768,
    width: 1448,
    height: 1086,
    alt: "Before and after website redesign transformation across desktop and mobile",
  },
  {
    lead: "Ongoing care,",
    accent: "built reliably.",
    src: "/services/service-06-maintenance.webp",
    srcSmall: "/services/service-06-maintenance-768.webp",
    smallWidth: 768,
    width: 1448,
    height: 1086,
    alt: "Website maintenance, uptime monitoring and support console across desktop and mobile",
  },
  {
    lead: "Mobile apps built",
    accent: "to perform.",
    src: "/services/service-07-mobile.webp",
    srcSmall: "/services/service-07-mobile-768.webp",
    smallWidth: 768,
    width: 1140,
    height: 941,
    alt: "Three smartphones showing a home healthcare app with services, home and booking screens",
    fit: "contain",
    caption: "Dr. Plus app, built by our software engineer",
  },
];

const DESKTOP_STEP_TARGETS = [0.02, 0.21, 0.36, 0.5, 0.64, 0.79, 0.96] as const;

const ENQUIRY_SERVICE_BRIDGE: Record<string, string> = {
  "Custom Software & Web Applications": "Custom Software / Web Applications",
  "Mobile App Development": "Mobile Application Development",
};

function indexFromProgress(progress: number): number {
  return Math.min(services.length - 1, Math.max(0, Math.floor(progress * services.length)));
}

const preloadedUrls = new Set<string>();

function preloadServiceIndex(idx: number) {
  if (typeof window === "undefined") return;
  const spec = SERVICE_VISUALS[idx];
  if (!spec) return;
  const url = window.matchMedia("(max-width: 767px)").matches ? spec.srcSmall : spec.src;
  if (preloadedUrls.has(url)) return;
  preloadedUrls.add(url);
  const img = new window.Image();
  img.decoding = "async";
  img.src = url;
}

/**
 * Frameless 4:3 visual surface blending naturally into the #151515 charcoal canvas.
 */
function ServiceVisualSurface({
  visual,
  eager = false,
}: {
  visual: ServiceVisualSpec;
  eager?: boolean;
}) {
  return (
    <figure className={`svc-visual-figure${visual.caption ? " has-caption" : ""}`}>
      <div className={`svc-visual-surface${visual.fit === "contain" ? " is-contain" : ""}`}>
        <img
          src={visual.srcSmall}
          srcSet={`${visual.srcSmall} ${visual.smallWidth}w, ${visual.src} ${visual.width}w`}
          sizes="(max-width: 767px) 92vw, (max-width: 1200px) 48vw, 660px"
          width={visual.width}
          height={visual.height}
          alt={visual.alt}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
        />
      </div>
      {visual.caption && (
        <figcaption className="svc-visual-caption">{visual.caption}</figcaption>
      )}
    </figure>
  );
}

/**
 * Stage 02 / 03 — Immersive Services Showcase (#services).
 * Desktop (>= 960px): Sticky split composition (preserved).
 * Mobile & Compact Tablet (< 960px): Dedicated interactive service explorer
 * with horizontal scrollable service selector, active presentation stage & touch/scroll progression.
 * Reduced Motion: Static semantic stacked sequence.
 */
export function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const runwayRef = useRef<HTMLDivElement>(null);
  const deckEntryRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLSpanElement>(null);

  const mobRunwayRef = useRef<HTMLDivElement>(null);
  const mobRailRef = useRef<HTMLDivElement>(null);
  const mobProgressRef = useRef<HTMLSpanElement>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const [active, setActive] = useState(0);
  const manualLockUntilRef = useRef(0);
  const activeRef = useRef(0);

  useEffect(() => {
    activeRef.current = active;
    // Proactively preload current + next two service visuals so scroll transitions have zero blank frames
    preloadServiceIndex(active);
    preloadServiceIndex(active + 1);
    preloadServiceIndex(active + 2);
  }, [active]);

  // Trigger early preloading of initial services once visitor approaches #services
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !("IntersectionObserver" in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          preloadServiceIndex(0);
          preloadServiceIndex(1);
          io.disconnect();
        }
      },
      { rootMargin: "900px 0px" }
    );
    io.observe(section);
    return () => io.disconnect();
  }, []);

  // Keep active tab centered horizontally inside mobile selector strip without hijacking page Y scroll
  useEffect(() => {
    const rail = mobRailRef.current;
    if (!rail) return;
    const btn = rail.children[active] as HTMLElement | undefined;
    if (!btn) return;
    const targetLeft = btn.offsetLeft - rail.clientWidth / 2 + btn.offsetWidth / 2;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    rail.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: prefersReduced ? "auto" : "smooth",
    });
  }, [active]);

  // Coordinated GSAP ScrollTrigger timelines for Desktop (>= 960px) and Mobile (< 960px)
  useEffect(() => {
    const runway = runwayRef.current;
    const deck = deckEntryRef.current;
    const bar = progressBarRef.current;
    const mobRunway = mobRunwayRef.current;
    const mobBar = mobProgressRef.current;
    if (!runway || !deck || !bar || !mobRunway || !mobBar) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    let refreshRaf = 0;
    const scheduleRefresh = () => {
      cancelAnimationFrame(refreshRaf);
      refreshRaf = requestAnimationFrame(() => ScrollTrigger.refresh(true));
    };

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Desktop (>= 960px): preserved Stage 02 composition
      mm.add("(min-width: 960px)", () => {
        gsap.fromTo(
          deck,
          { y: 40, scale: 0.93, rotateX: 5, rotateY: -7 },
          {
            y: 0,
            scale: 1,
            rotateX: 0,
            rotateY: 0,
            ease: "none",
            scrollTrigger: {
              trigger: runway,
              start: "top 92%",
              end: "top 16%",
              scrub: 0.35,
            },
          }
        );

        ScrollTrigger.create({
          trigger: runway,
          start: "top top+=76",
          end: "bottom bottom",
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const count = services.length;
            const minScale = 1 / count;
            const fillScale = Math.max(minScale, minScale + self.progress * (1 - minScale));
            bar.style.transform = `scaleX(${fillScale})`;

            const stepLocal = (self.progress * count) % 1;
            const driftTilt = (stepLocal - 0.5) * -2.2;
            deck.style.setProperty("--svc-drift-ry", `${driftTilt.toFixed(2)}deg`);

            if (Date.now() < manualLockUntilRef.current) return;
            const nextIdx = indexFromProgress(self.progress);
            if (nextIdx !== activeRef.current) {
              setActive(nextIdx);
            }
          },
        });
      });

      // Mobile / Tablet (< 960px): compact scroll-driven active service progression
      mm.add("(max-width: 959px)", () => {
        ScrollTrigger.create({
          trigger: mobRunway,
          start: "top top+=68",
          end: "bottom bottom",
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const minScale = 1 / services.length;
            const fillScale = Math.max(minScale, minScale + self.progress * (1 - minScale));
            mobBar.style.transform = `scaleX(${fillScale})`;

            if (Date.now() < manualLockUntilRef.current) return;
            const nextIdx = indexFromProgress(self.progress);
            if (nextIdx !== activeRef.current) {
              setActive(nextIdx);
            }
          },
        });
      });
    }, sectionRef);

    window.addEventListener("resize", scheduleRefresh, { passive: true });
    return () => {
      cancelAnimationFrame(refreshRaf);
      window.removeEventListener("resize", scheduleRefresh);
      ctx.revert();
    };
  }, []);

  // Direct service selection across both desktop and mobile interactive explorers
  const selectService = useCallback((idx: number, syncScroll = true) => {
    const clamped = Math.max(0, Math.min(services.length - 1, idx));
    setActive(clamped);
    track("service_select", { service_type: services[clamped].title });

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const isMobileViewport = window.matchMedia("(max-width: 959px)").matches;
    const targetProgress = DESKTOP_STEP_TARGETS[clamped];
    const minScale = 1 / services.length;

    if (isMobileViewport) {
      if (mobProgressRef.current) {
        mobProgressRef.current.style.transform = `scaleX(${Math.max(minScale, minScale + targetProgress * (1 - minScale))})`;
      }
      const mobRunway = mobRunwayRef.current;
      if (!mobRunway || !syncScroll) return;
      const stickyH = mobRunway.querySelector<HTMLElement>(".svc-mob-sticky")?.offsetHeight ?? window.innerHeight - 80;
      const travel = Math.max(1, mobRunway.offsetHeight - stickyH - 12);
      const runwayTop = mobRunway.getBoundingClientRect().top + window.scrollY;
      const targetY = runwayTop - 68 + targetProgress * travel;
      manualLockUntilRef.current = Date.now() + 700;
      window.scrollTo({ top: Math.max(0, targetY), behavior: "smooth" });
      return;
    }

    const runway = runwayRef.current;
    if (!runway) return;
    const stickyTopOffset = 76;
    const stickyFrameHeight =
      runway.querySelector<HTMLElement>(".services-sticky-frame")?.offsetHeight ??
      window.innerHeight - 90;
    const travel = Math.max(1, runway.offsetHeight - stickyFrameHeight - 14);
    const runwayAbsTop = runway.getBoundingClientRect().top + window.scrollY;
    const targetY = runwayAbsTop - stickyTopOffset + targetProgress * travel;

    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${Math.max(minScale, minScale + targetProgress * (1 - minScale))})`;
    }

    manualLockUntilRef.current = Date.now() + 750;
    window.scrollTo({ top: Math.max(0, targetY), behavior: "smooth" });
  }, []);

  const handleTouchStart = (e: TouchEvent) => {
    const t = e.touches[0];
    if (t) touchStartRef.current = { x: t.clientX, y: t.clientY };
  };

  const handleTouchEnd = (e: TouchEvent) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    const end = e.changedTouches[0];
    if (!start || !end) return;
    const dx = end.clientX - start.x;
    const dy = end.clientY - start.y;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.6) {
      if (dx < 0 && activeRef.current < services.length - 1) {
        selectService(activeRef.current + 1, false);
      } else if (dx > 0 && activeRef.current > 0) {
        selectService(activeRef.current - 1, false);
      }
    }
  };

  const handleDiscuss = (title: string) => {
    const enquiryTarget = ENQUIRY_SERVICE_BRIDGE[title] ?? title;
    window.dispatchEvent(new CustomEvent("duotek:select-service", { detail: enquiryTarget }));
    track("start_project_click", { cta_location: "service", service_type: title });
  };

  const activeService = services[active];
  const activeVisual = SERVICE_VISUALS[active];
  const initialProgressScale = (1 / services.length).toFixed(4);
  const activeCountLabel = String(active + 1).padStart(2, "0");
  const totalCountLabel = String(services.length).padStart(2, "0");

  return (
    <section ref={sectionRef} className="services-stage" id="services">
      {/* 1. Desktop Interactive Sticky Split Showcase (>= 960px, hidden in reduced-motion) */}
      <div ref={runwayRef} className="services-desktop-runway">
        <div className="services-sticky-frame">
          <div className="container services-frame-inner">
            <header className="services-top-bar">
              <div className="services-top-left">
                <span className="eyebrow services-eyebrow">01 — WHAT WE BUILD</span>
                <h2 className="services-display-heading">
                  <span>WHAT WE</span>
                  <span>
                    <em>BUILD.</em>
                  </span>
                </h2>
              </div>

              <p className="services-top-lead">
                Ideas engineered into meaningful digital experiences for businesses in Dubai and across the UAE.
              </p>
            </header>

            <div className="services-showcase-split">
              <div className="services-left-rail">
                <div className="svc-selector-list" role="group" aria-label="Services index">
                  {services.map((service, i) => {
                    const isSelected = active === i;
                    return (
                      <h3 key={service.title} className="svc-selector-heading">
                        <button
                          type="button"
                          id={`svc-tab-${i}`}
                          aria-pressed={isSelected}
                          aria-controls={`svc-desktop-panel-${i}`}
                          className={`svc-selector-btn${isSelected ? " is-active" : ""}`}
                          onClick={() => selectService(i)}
                          onKeyDown={(e) => {
                            if (e.key === "ArrowDown" || e.key === "ArrowRight") {
                              e.preventDefault();
                              const next = (i + 1) % services.length;
                              selectService(next);
                              document.getElementById(`svc-tab-${next}`)?.focus();
                            } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
                              e.preventDefault();
                              const prev = (i - 1 + services.length) % services.length;
                              selectService(prev);
                              document.getElementById(`svc-tab-${prev}`)?.focus();
                            }
                          }}
                        >
                          <span className="svc-selector-num" aria-hidden="true">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span className="svc-selector-name">{service.title}</span>
                        </button>
                      </h3>
                    );
                  })}
                </div>

                <div className="svc-thesis-deck">
                  {services.map((service, i) => {
                    const visual = SERVICE_VISUALS[i];
                    const isActive = active === i;
                    return (
                      <div
                        key={service.title}
                        id={`svc-desktop-panel-${i}`}
                        role="group"
                        aria-labelledby={`svc-tab-${i}`}
                        className={`svc-thesis-slide${isActive ? " is-active" : ""}`}
                        aria-hidden={!isActive}
                      >
                        <p className="svc-thesis-heading">
                          <span>{visual.lead}</span> <em>{visual.accent}</em>
                        </p>
                        <p>{service.description}</p>
                        <div className="svc-thesis-foot">
                          <span className="svc-scope">{service.scope}</span>
                          <a
                            className="svc-discuss-cta"
                            href="#enquiry"
                            tabIndex={isActive ? 0 : -1}
                            onClick={() => handleDiscuss(service.title)}
                          >
                            <span>Discuss this service</span>
                            <ArrowUpRight size={15} />
                          </a>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div ref={deckEntryRef} className="svc-stage-deck">
                {services.map((service, i) => {
                  const visual = SERVICE_VISUALS[i];
                  const stateClass =
                    active === i
                      ? " is-active"
                      : i < active
                        ? " is-past"
                        : " is-upcoming";
                  return (
                    <div
                      key={service.title}
                      className={`svc-stage-slide${stateClass}`}
                      aria-hidden={active !== i}
                    >
                      <ServiceVisualSurface visual={visual} />
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="services-progress-strip">
              <div className="services-progress-track" aria-hidden="true">
                <span
                  ref={progressBarRef}
                  className="services-progress-fill"
                  style={{ transform: `scaleX(${initialProgressScale})` }}
                />
              </div>
              <span className="services-progress-count" aria-live="polite">
                {`${activeCountLabel} / ${totalCountLabel}`}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Dedicated Mobile & Compact Tablet Interactive Explorer (< 960px) */}
      <div className="services-mobile-explorer">
        <div className="container">
          <header className="services-top-bar is-mobile-head">
            <div className="services-top-left">
              <span className="eyebrow services-eyebrow">01 — WHAT WE BUILD</span>
              <h2 className="services-display-heading">
                <span>WHAT WE</span>
                <span>
                  <em>BUILD.</em>
                </span>
              </h2>
            </div>
            <p className="services-top-lead">
              Ideas engineered into meaningful digital experiences for businesses in Dubai and across the UAE.
            </p>
          </header>
        </div>

        <div ref={mobRunwayRef} className="svc-mob-runway">
          <div className="svc-mob-sticky">
            {/* Horizontal Scrollable Named Selector */}
            <div
              ref={mobRailRef}
              className="svc-mob-rail"
              role="tablist"
              aria-label="Mobile service explorer"
            >
              {services.map((service, i) => {
                const isSelected = active === i;
                return (
                  <button
                    key={service.title}
                    type="button"
                    role="tab"
                    id={`svc-mob-tab-${i}`}
                    aria-selected={isSelected}
                    aria-controls={`svc-mob-panel-${i}`}
                    className={`svc-mob-tab${isSelected ? " is-active" : ""}`}
                    onClick={() => selectService(i, false)}
                    onKeyDown={(e) => {
                      if (e.key === "ArrowRight") {
                        e.preventDefault();
                        const next = (i + 1) % services.length;
                        selectService(next, false);
                        document.getElementById(`svc-mob-tab-${next}`)?.focus();
                      } else if (e.key === "ArrowLeft") {
                        e.preventDefault();
                        const prev = (i - 1 + services.length) % services.length;
                        selectService(prev, false);
                        document.getElementById(`svc-mob-tab-${prev}`)?.focus();
                      }
                    }}
                  >
                    <span>0{i + 1}</span>
                    <b>{service.title}</b>
                  </button>
                );
              })}
            </div>

            {/* Active Mobile Presentation Stage (supports horizontal touch swipe + smooth transitions) */}
            <div
              className="container svc-mob-stage"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <div className="svc-mob-stage-top">
                <div className="svc-meta-line">
                  <span className="svc-num">0{active + 1}</span>
                  <span className="svc-tag">{activeService.tag}</span>
                </div>
                <div className="svc-mob-step-arrows">
                  <button
                    type="button"
                    aria-label="Previous service"
                    disabled={active === 0}
                    onClick={() => selectService(active - 1, false)}
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    aria-label="Next service"
                    disabled={active === services.length - 1}
                    onClick={() => selectService(active + 1, false)}
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>

              <div className="svc-mob-head-deck">
                <h3>{activeService.title}</h3>
                <p className="svc-stack-thesis">
                  {activeVisual.lead} <em>{activeVisual.accent}</em>
                </p>
              </div>

              {/* Active 4:3 Visual Deck */}
              <div className="svc-mob-visual-deck">
                {services.map((service, i) => {
                  const visual = SERVICE_VISUALS[i];
                  const stateClass =
                    active === i
                      ? " is-active"
                      : i < active
                        ? " is-past"
                        : " is-upcoming";
                  return (
                    <div
                      key={service.title}
                      className={`svc-mob-visual-slide${stateClass}`}
                      aria-hidden={active !== i}
                    >
                      <ServiceVisualSurface visual={visual} />
                    </div>
                  );
                })}
              </div>

              {/* Active Description, Capabilities & Enquiry Action */}
              <div
                id={`svc-mob-panel-${active}`}
                role="tabpanel"
                aria-labelledby={`svc-mob-tab-${active}`}
                className="svc-mob-copy-block"
              >
                <p>{activeService.description}</p>
                <span className="svc-scope">{activeService.scope}</span>
                <div className="svc-mob-action-row">
                  <a
                    className="svc-discuss-cta"
                    href="#enquiry"
                    onClick={() => handleDiscuss(activeService.title)}
                  >
                    <span>Discuss this service</span>
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>

              {/* Progress Strip clear of WhatsApp button */}
              <div className="svc-mob-progress-strip">
                <div className="services-progress-track" aria-hidden="true">
                  <span
                    ref={mobProgressRef}
                    className="services-progress-fill"
                    style={{ transform: `scaleX(${initialProgressScale})` }}
                  />
                </div>
                <span className="services-progress-count" aria-live="polite">
                  {`${activeCountLabel} / ${totalCountLabel}`}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
