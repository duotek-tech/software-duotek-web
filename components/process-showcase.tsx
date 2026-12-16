"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { steps } from "@/content/services";
import { track } from "@/lib/analytics";

gsap.registerPlugin(ScrollTrigger);

interface StageSpec {
  num: string;
  title: string;
  kicker: string;
  description: string;
}

const PROCESS_STAGES: readonly StageSpec[] = [
  {
    num: steps[0][0],
    title: "DISCOVER",
    kicker: "Define the direction",
    description: steps[0][2],
  },
  {
    num: steps[1][0],
    title: "DESIGN",
    kicker: "Shape the experience",
    description: steps[1][2],
  },
  {
    num: steps[2][0],
    title: "DEVELOP",
    kicker: "Engineer the solution",
    description: steps[2][2],
  },
  {
    num: steps[3][0],
    title: "LAUNCH",
    kicker: "Ready for the world",
    description: steps[3][2],
  },
];

/**
 * Renders the distinct stage-specific visual for the consistent concept ("THE ALCOVE"),
 * illustrating its continuous transformation from blueprint wireframe -> polished UI -> code architecture -> responsive product.
 */
function StageProductVisual({ index }: { index: number }) {
  if (index === 0) {
    // 01 Discover: Blueprint drafting board, content wireframes & diagonal media slot
    return (
      <div className="proc-card-visual is-discover" aria-hidden="true">
        <div className="proc-v-topdots">
          <i />
          <i />
          <i />
          <span>BRIEF · WIREFRAME</span>
        </div>
        <div className="proc-disc-grid">
          <div className="proc-disc-lines">
            <i className="w-title" />
            <i className="w-sub" />
            <i className="w-body" />
            <i className="w-cta" />
          </div>
          <div className="proc-disc-wirebox">
            <svg viewBox="0 0 120 90" fill="none">
              <rect x="2" y="2" width="116" height="86" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="2" y1="2" x2="118" y2="88" stroke="currentColor" strokeWidth="1" />
              <line x1="118" y1="2" x2="2" y2="88" stroke="currentColor" strokeWidth="1" />
            </svg>
          </div>
        </div>
        <div className="proc-disc-foot">
          <span>IA · USER FLOW</span>
          <span>01 → 03</span>
        </div>
      </div>
    );
  }

  if (index === 1) {
    // 02 Design: Warm off-white editorial layout with typography, photography & accent tokens
    return (
      <div className="proc-card-visual is-design" aria-hidden="true">
        <div className="proc-des-header">
          <strong>THE ALCOVE</strong>
          <span>Spaces · Residences</span>
        </div>
        <div className="proc-des-grid">
          <div className="proc-des-copy">
            <strong>
              Spaces.
              <br />
              Reimagined.
            </strong>
            <i className="proc-des-pill" />
          </div>
          <div className="proc-des-media">
            <img
              src="/images/hero-panel-arch-480.webp"
              srcSet="/images/hero-panel-arch-480.webp 480w, /images/hero-panel-arch.webp 1024w"
              sizes="(max-width: 767px) 140px, 200px"
              width={480}
              height={270}
              alt=""
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
        <div className="proc-des-tokens">
          <i style={{ background: "#151515" }} />
          <i style={{ background: "#EF5B24" }} />
          <i style={{ background: "#E5DDD2" }} />
          <span>MONA SANS · GRID</span>
        </div>
      </div>
    );
  }

  if (index === 2) {
    // 03 Develop: Component code lines beside live rendered product module
    return (
      <div className="proc-card-visual is-develop" aria-hidden="true">
        <div className="proc-dev-bar">
          <span>app/page.tsx</span>
          <b>VERIFIED BUILD</b>
        </div>
        <div className="proc-dev-split">
          <div className="proc-dev-code">
            <i className="c-orange" />
            <i className="c-light short" />
            <i className="c-orange med" />
            <i className="c-muted" />
            <i className="c-light" />
            <i className="c-orange short" />
          </div>
          <div className="proc-dev-preview">
            <div className="proc-dev-thumb">
              <img
                src="/images/hero-panel-arch-480.webp"
                srcSet="/images/hero-panel-arch-480.webp 480w, /images/hero-panel-arch.webp 1024w"
                sizes="(max-width: 767px) 140px, 200px"
                width={480}
                height={270}
                alt=""
                loading="lazy"
                decoding="async"
              />
            </div>
            <i className="proc-dev-line" />
            <i className="proc-dev-btn" />
          </div>
        </div>
      </div>
    );
  }

  // 04 Launch: Complete multi-device responsive desktop + foreground iPhone preview
  return (
    <div className="proc-card-visual is-launch" aria-hidden="true">
      <div className="proc-lnch-desktop">
        <div className="proc-des-header">
          <strong>THE ALCOVE</strong>
          <span>thealcove.ae</span>
        </div>
        <div className="proc-des-grid">
          <div className="proc-des-copy">
            <strong>Spaces.</strong>
            <small>Modern living by the water.</small>
            <i className="proc-des-pill" />
          </div>
          <div className="proc-des-media">
            <img
              src="/images/hero-panel-arch-480.webp"
              srcSet="/images/hero-panel-arch-480.webp 480w, /images/hero-panel-arch.webp 1024w"
              sizes="(max-width: 767px) 140px, 200px"
              width={480}
              height={270}
              alt=""
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
      <div className="proc-lnch-phone">
        <div className="proc-lnch-notch" />
        <div className="proc-lnch-pthumb">
          <img
            src="/images/hero-panel-arch-480.webp"
            srcSet="/images/hero-panel-arch-480.webp 480w, /images/hero-panel-arch.webp 1024w"
            sizes="(max-width: 767px) 90px, 120px"
            width={480}
            height={270}
            alt=""
            loading="lazy"
            decoding="async"
          />
        </div>
        <i className="proc-lnch-pbtn" />
      </div>
    </div>
  );
}

/**
 * Interactive Visual Journey Process Showcase (#process).
 * Uses natural scrolling (no pinner locking!) to avoid repeating Services' pinned pattern:
 * - Desktop (>= 960px): Centered editorial display heading + 4-stage horizontal visual wave evolution.
 * - Mobile & Tablet (< 960px): Connected alternating vertical visual timeline with animated spine.
 */
export function ProcessShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const desktopWaveRef = useRef<SVGPathElement>(null);
  const mobileSpineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Desktop unified wave & staggered progressive stage entrance
      mm.add("(min-width: 960px)", () => {
        const wave = desktopWaveRef.current;
        if (wave) {
          const len = wave.getTotalLength();
          gsap.set(wave, { strokeDasharray: len, strokeDashoffset: len });
          gsap.to(wave, {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: {
              trigger: ".proc-desktop-journey",
              start: "top 82%",
              end: "center 48%",
              scrub: 0.45,
            },
          });
        }

        const cards = gsap.utils.toArray<HTMLElement>(".proc-stage-col", root);
        gsap.from(cards, {
          y: 30,
          opacity: 0,
          duration: 0.65,
          stagger: 0.11,
          ease: "power3.out",
          clearProps: "opacity,transform",
          scrollTrigger: {
            trigger: ".proc-desktop-journey",
            start: "top 80%",
            once: true,
          },
        });
      });

      // Mobile vertical timeline animated spine + alternating stage entrances
      mm.add("(max-width: 959px)", () => {
        const spine = mobileSpineRef.current;
        if (spine) {
          gsap.fromTo(
            spine,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: ".proc-desktop-journey",
                start: "top 78%",
                end: "bottom 72%",
                scrub: 0.35,
              },
            }
          );
        }

        const items = gsap.utils.toArray<HTMLElement>(".proc-stage-col", root);
        items.forEach((item) => {
          gsap.from(item, {
            y: 24,
            opacity: 0,
            duration: 0.55,
            ease: "power2.out",
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger: item,
              start: "top 86%",
              once: true,
            },
          });
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="process-journey-section" id="process">
      <div className="container">
        {/* Centered Editorial Headline Header */}
        <header className="proc-journey-header">
          <span className="eyebrow proc-journey-eyebrow">02 / HOW WE BUILD IT</span>
          <h2 className="proc-journey-title">
            <span>FROM IDEA TO</span>
            <span>
              <em>EXPERIENCE.</em>
            </span>
          </h2>
          <p className="proc-journey-sub">
            Four connected stages. One considered digital experience — good work moves with purpose.
          </p>
        </header>

        {/* Single Semantic 4-Stage Journey (Horizontal Wave >= 960px, Vertical Spine Timeline < 960px) */}
        <div className="proc-desktop-journey">
          <svg
            className="proc-wave-svg"
            viewBox="0 0 1200 180"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              className="proc-wave-base"
              d="M 110 92 C 250 32, 340 44, 430 98 C 520 152, 620 154, 730 96 C 840 38, 950 42, 1090 92"
            />
            <path
              ref={desktopWaveRef}
              className="proc-wave-progress"
              d="M 110 92 C 250 32, 340 44, 430 98 C 520 152, 620 154, 730 96 C 840 38, 950 42, 1090 92"
            />
          </svg>

          <div className="proc-m-spine-track" aria-hidden="true">
            <div ref={mobileSpineRef} className="proc-m-spine-fill" />
          </div>

          <ol className="proc-stages-grid">
            {PROCESS_STAGES.map((stage, i) => (
              <li
                key={stage.num}
                className={`proc-stage-col is-stage-${i + 1} ${i % 2 === 1 ? "is-even-alt" : "is-odd-primary"}`}
              >
                <div className="proc-visual-tilt">
                  <StageProductVisual index={i} />
                </div>

                <div className="proc-stage-node" aria-hidden="true">
                  <span>{stage.num}</span>
                </div>

                <div className="proc-stage-meta">
                  <h3>{stage.title}</h3>
                  <b>{stage.kicker}</b>
                  <p>{stage.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Concluding Enquiry Strip */}
        <footer className="proc-journey-foot">
          <a
            className="proc-build-cta"
            href="#enquiry"
            onClick={() => track("start_project_click", { cta_location: "process" })}
          >
            <span>Let&apos;s build something together</span>
            <ArrowUpRight size={17} />
          </a>
        </footer>
      </div>
    </section>
  );
}
