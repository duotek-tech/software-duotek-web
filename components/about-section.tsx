"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { aboutCapabilities } from "@/content/services";
import { site } from "@/config/site";
import { track } from "@/lib/analytics";

gsap.registerPlugin(ScrollTrigger);

type CapabilityKey = (typeof aboutCapabilities)[number]["key"];

function CapabilityMotif({ kind }: { kind: CapabilityKey }) {
  if (kind === "design") {
    return (
      <svg viewBox="0 0 240 96" fill="none" className="about-motif-svg" aria-hidden="true">
        {/* Background interface frame */}
        <rect
          x="18"
          y="14"
          width="142"
          height="68"
          rx="3"
          stroke="rgba(244, 242, 238, 0.22)"
          strokeWidth="1"
        />
        <line x1="18" y1="28" x2="160" y2="28" stroke="rgba(244, 242, 238, 0.12)" strokeWidth="1" />
        <circle cx="27" cy="21" r="1.8" fill="rgba(244, 242, 238, 0.3)" />
        <circle cx="34" cy="21" r="1.8" fill="rgba(244, 242, 238, 0.2)" />
        {/* Baseline editorial wireframe inside artboard */}
        <line x1="30" y1="40" x2="94" y2="40" stroke="rgba(244, 242, 238, 0.38)" strokeWidth="2.5" />
        <line x1="30" y1="49" x2="78" y2="49" stroke="rgba(244, 242, 238, 0.16)" strokeWidth="1.5" />
        <rect x="30" y="58" width="44" height="12" rx="2" fill="rgba(239, 91, 36, 0.2)" stroke="#EF5B24" strokeWidth="1" />
        {/* Responsive mobile viewport layer */}
        <rect
          x="146"
          y="8"
          width="52"
          height="80"
          rx="5"
          fill="#151515"
          stroke="rgba(244, 242, 238, 0.42)"
          strokeWidth="1.2"
        />
        <line x1="164" y1="15" x2="180" y2="15" stroke="rgba(244, 242, 238, 0.25)" strokeWidth="1.5" strokeLinecap="round" />
        <rect x="154" y="25" width="36" height="22" rx="2" stroke="rgba(239, 91, 36, 0.6)" strokeWidth="1" />
        <line x1="154" y1="56" x2="184" y2="56" stroke="rgba(244, 242, 238, 0.3)" strokeWidth="1.5" />
        <line x1="154" y1="63" x2="176" y2="63" stroke="rgba(244, 242, 238, 0.16)" strokeWidth="1.5" />
        <rect x="154" y="71" width="36" height="7" rx="1.5" fill="#EF5B24" />
        {/* Precision guide ticks */}
        <line x1="210" y1="14" x2="226" y2="14" stroke="rgba(239, 91, 36, 0.45)" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="218" y1="14" x2="218" y2="82" stroke="rgba(239, 91, 36, 0.25)" strokeWidth="1" strokeDasharray="2 3" />
        <line x1="210" y1="82" x2="226" y2="82" stroke="rgba(239, 91, 36, 0.45)" strokeWidth="1" strokeDasharray="3 3" />
      </svg>
    );
  }

  if (kind === "engineer") {
    return (
      <svg viewBox="0 0 240 96" fill="none" className="about-motif-svg" aria-hidden="true">
        {/* Orthogonal architecture bus */}
        <path
          className="about-motif-trace"
          d="M 28 48 H 76 L 96 26 H 150 M 76 48 L 96 70 H 150 M 150 26 L 184 48 L 150 70"
          stroke="rgba(244, 242, 238, 0.24)"
          strokeWidth="1.2"
        />
        <path
          className="about-motif-pulse"
          d="M 28 48 H 76 L 96 26 H 150"
          stroke="#EF5B24"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        {/* Entry node */}
        <rect x="12" y="34" width="34" height="28" rx="3" fill="#151515" stroke="rgba(244, 242, 238, 0.35)" strokeWidth="1.1" />
        <path d="M 24 44 L 19 48 L 24 52 M 34 44 L 39 48 L 34 52 M 31 42 L 27 54" stroke="#EF5B24" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        {/* Upper compute block */}
        <rect x="126" y="12" width="44" height="28" rx="3" fill="#181818" stroke="rgba(244, 242, 238, 0.24)" strokeWidth="1" />
        <line x1="134" y1="22" x2="160" y2="22" stroke="rgba(244, 242, 238, 0.42)" strokeWidth="2" />
        <line x1="134" y1="30" x2="152" y2="30" stroke="rgba(239, 91, 36, 0.65)" strokeWidth="1.5" />
        {/* Lower data block */}
        <rect x="126" y="56" width="44" height="28" rx="3" fill="#181818" stroke="rgba(244, 242, 238, 0.24)" strokeWidth="1" />
        <line x1="134" y1="66" x2="162" y2="66" stroke="rgba(244, 242, 238, 0.35)" strokeWidth="2" />
        <line x1="134" y1="74" x2="148" y2="74" stroke="rgba(244, 242, 238, 0.18)" strokeWidth="1.5" />
        {/* Verified output endpoint */}
        <circle cx="204" cy="48" r="14" fill="rgba(239, 91, 36, 0.1)" stroke="#EF5B24" strokeWidth="1.3" />
        <circle cx="204" cy="48" r="4" fill="#EF5B24" />
      </svg>
    );
  }

  if (kind === "growth") {
    return (
      <svg viewBox="0 0 240 96" fill="none" className="about-motif-svg" aria-hidden="true">
        {/* Semantic hierarchy bars */}
        <line x1="18" y1="76" x2="222" y2="76" stroke="rgba(244, 242, 238, 0.12)" strokeWidth="1" />
        <rect x="20" y="54" width="22" height="22" rx="1.5" fill="rgba(244, 242, 238, 0.08)" stroke="rgba(244, 242, 238, 0.18)" strokeWidth="1" />
        <rect x="52" y="44" width="22" height="32" rx="1.5" fill="rgba(244, 242, 238, 0.12)" stroke="rgba(244, 242, 238, 0.24)" strokeWidth="1" />
        <rect x="84" y="34" width="22" height="42" rx="1.5" fill="rgba(244, 242, 238, 0.16)" stroke="rgba(244, 242, 238, 0.3)" strokeWidth="1" />
        {/* Search-to-conversion trajectory */}
        <path
          className="about-motif-trace"
          d="M 24 60 C 66 58, 92 44, 134 38 C 166 33, 186 22, 212 18"
          stroke="rgba(244, 242, 238, 0.28)"
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />
        <path
          className="about-motif-pulse"
          d="M 95 43 C 134 36, 174 26, 212 18"
          stroke="#EF5B24"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="95" cy="43" r="3.5" fill="#151515" stroke="rgba(244, 242, 238, 0.7)" strokeWidth="1.4" />
        <circle cx="152" cy="34" r="3.5" fill="#151515" stroke="#EF5B24" strokeWidth="1.5" />
        <circle cx="212" cy="18" r="6.5" fill="rgba(239, 91, 36, 0.16)" stroke="#EF5B24" strokeWidth="1.4" />
        <circle cx="212" cy="18" r="2.6" fill="#EF5B24" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 240 96" fill="none" className="about-motif-svg" aria-hidden="true">
      {/* Modular extensible system blocks */}
      <line x1="28" y1="48" x2="212" y2="48" stroke="rgba(244, 242, 238, 0.18)" strokeWidth="1.2" />
      <rect x="20" y="22" width="38" height="20" rx="2.5" fill="#181818" stroke="rgba(244, 242, 238, 0.28)" strokeWidth="1" />
      <rect x="20" y="54" width="38" height="20" rx="2.5" fill="#181818" stroke="rgba(244, 242, 238, 0.22)" strokeWidth="1" />
      <rect x="82" y="18" width="44" height="24" rx="2.5" fill="#181818" stroke="rgba(244, 242, 238, 0.36)" strokeWidth="1.1" />
      <rect x="82" y="54" width="44" height="24" rx="2.5" fill="#181818" stroke="rgba(244, 242, 238, 0.22)" strokeWidth="1" />
      <rect x="148" y="34" width="52" height="28" rx="3" fill="rgba(239, 91, 36, 0.08)" stroke="#EF5B24" strokeWidth="1.2" />
      {/* Connectors */}
      <line x1="39" y1="42" x2="39" y2="54" stroke="rgba(244, 242, 238, 0.24)" strokeWidth="1" />
      <line x1="104" y1="42" x2="104" y2="54" stroke="rgba(244, 242, 238, 0.24)" strokeWidth="1" />
      <circle cx="174" cy="48" r="4.5" fill="#EF5B24" />
      <circle cx="174" cy="48" r="9.5" stroke="rgba(239, 91, 36, 0.45)" strokeWidth="1" strokeDasharray="3 3" />
    </svg>
  );
}

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      const headEls = section.querySelectorAll<HTMLElement>(".about-anim-head");
      if (headEls.length) {
        gsap.from(headEls, {
          y: 20,
          opacity: 0,
          duration: 0.72,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "opacity,transform",
          scrollTrigger: {
            trigger: section,
            start: "top 82%",
            once: true,
          },
        });
      }

      const modules = section.querySelectorAll<HTMLElement>(".about-quadrant");
      if (modules.length) {
        gsap.from(modules, {
          y: 18,
          opacity: 0,
          duration: 0.68,
          stagger: 0.09,
          ease: "power2.out",
          clearProps: "opacity,transform",
          scrollTrigger: {
            trigger: ".about-quad-grid",
            start: "top 84%",
            once: true,
          },
        });
      }

      const traces = section.querySelectorAll<SVGGeometryElement>(".about-motif-pulse");
      traces.forEach((trace) => {
        const len = trace.getTotalLength();
        gsap.set(trace, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(trace, {
          strokeDashoffset: 0,
          duration: 1.05,
          ease: "power2.out",
          scrollTrigger: {
            trigger: trace,
            start: "top 86%",
            once: true,
          },
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const target = e.currentTarget;
    const rect = target.getBoundingClientRect();
    target.style.setProperty("--px", `${Math.round(e.clientX - rect.left)}px`);
    target.style.setProperty("--py", `${Math.round(e.clientY - rect.top)}px`);
  };

  return (
    <section
      ref={sectionRef}
      className="about-section"
      id="why-duotek"
      aria-labelledby="about-heading"
    >
      <div className="container">
        <header className="about-header">
          <div className="about-header-copy">
            <span className="eyebrow about-anim-head">04 — THE DUOTEK DIFFERENCE</span>
            <h2 id="about-heading" className="about-anim-head">
              CREATIVE THINKING.
              <br />
              <em>SERIOUS ENGINEERING.</em>
            </h2>
            <p className="about-sub about-anim-head">
              We connect design, technology and business strategy to build digital experiences with purpose.
            </p>
          </div>

          <div className="about-header-ornament about-anim-head" aria-hidden="true">
            <svg viewBox="0 0 220 140" fill="none">
              <line x1="16" y1="124" x2="148" y2="12" stroke="rgba(239, 91, 36, 0.34)" strokeWidth="1" />
              <line x1="68" y1="128" x2="198" y2="18" stroke="rgba(239, 91, 36, 0.22)" strokeWidth="1" />
              <circle cx="148" cy="12" r="2.5" fill="rgba(239, 91, 36, 0.55)" />
            </svg>
          </div>
        </header>

        <div className="about-quad-grid">
          {aboutCapabilities.map((item, idx) => (
            <article
              key={item.key}
              className={`about-quadrant ${idx % 2 === 0 ? "is-even" : "is-odd"}`}
              onPointerMove={handlePointerMove}
            >
              <div className="about-quad-top">
                <span className="about-quad-num">{item.num}</span>
                <div className="about-motif-wrap">
                  <CapabilityMotif kind={item.key} />
                </div>
              </div>

              <div className="about-quad-body">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="about-credibility">
          <div className="about-credibility-copy">
            <strong>A digital practice of Duotek Group.</strong>
            <p>
              Based in Dubai, we combine focused digital design and software engineering with the experience of an
              established UAE technology group.
            </p>
          </div>
          <a
            className="about-parent-link"
            href={site.parentUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("parent_website_click", { cta_location: "about" })}
          >
            <span>Discover Duotek Group</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
