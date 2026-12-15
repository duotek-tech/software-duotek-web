"use client";

import Image from "next/image";
import { HeroStage } from "@/components/hero-stage";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { useEffect, useRef } from "react";
import { services, steps } from "@/content/services";
import { track } from "@/lib/analytics";

const serviceVisuals = [
  ["/images/concept-hero-1376.webp", "An original website design concept shown on desktop and mobile"],
  ["/images/concept-vernacular-1376.webp", "Editorial corporate website concept across desktop and mobile"],
  ["/images/concept-coffee-1376.webp", "Specialty retail e-commerce storefront concept"],
  ["/images/duotek-service-app.webp", "Custom appointment and operations software shown on desktop and mobile"],
  ["/images/concept-alcove-1376.webp", "Hospitality website redesign concept across desktop and mobile"],
  ["/images/duotek-service-care.webp", "Website care dashboard with uptime, updates and backup status"],
] as const;

const labels = ["Design systems", "Corporate platforms", "Online retail", "Custom software", "Digital refresh", "Ongoing care"];
const scopes = ["Custom UI / Responsive design / SEO", "Information architecture / CMS / Multilingual", "Product merchandising / Storefront / Checkout", "Portals / Workflows / Integrations", "UX review / Redesign / Migration", "Updates / Security / Technical care"];
const cardFooters = ["BRAND SYSTEMS", "CONTENT ARCHITECTURE", "COMMERCE EXPERIENCES", "CONNECTED WORKFLOWS", "SITE EVOLUTION", "TECHNICAL STEWARDSHIP"];

export function Hero() {
  return <>
    <HeroStage />
    <div className="marquee-band" aria-label="Our capabilities"><div className="marquee-track" aria-hidden="true">{Array.from({ length: 4 }, (_, i) => <span key={i}>WEB DESIGN <b>✳</b> DEVELOPMENT <b>✳</b> E-COMMERCE <b>✳</b> WEB APPLICATIONS <b>✳</b> DIGITAL EXPERIENCES <b>✳</b> SOFTWARE ENGINEERING <b>✳</b></span>)}</div></div>
  </>;
}
export function Services() {
  useEffect(() => {
    const nodes = [...document.querySelectorAll<HTMLElement>(".service-sheet")];
    if (!nodes.length || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const index = Number((entry.target as HTMLElement).dataset.index);
        nodes.forEach((node, i) => node.classList.toggle("is-current", i === index));
      }
    }), { rootMargin: "-35% 0px -45% 0px", threshold: 0 });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);
  return <section className="services-journey" id="services"><div className="services-intro"><span className="eyebrow">What we make · 01—06</span><h2>Technology should<br /><em>feel human.</em></h2><p>From the first impression to the final interaction, we build digital experiences that make complex things clear.</p><span className="intro-note">Scroll through the practice <ArrowDown size={14}/></span></div><div className="service-stack">{services.map((service, i) => <article className={`service-sheet service-sheet-${i + 1}`} key={service.title} data-index={i} style={{ "--sheet-index": i } as React.CSSProperties}>
      <div className="sheet-head"><span>0{i + 1} <i /> {labels[i]}</span><span>DUOTEK / DIGITAL PRACTICE</span></div>
      <div className="sheet-content"><div className="sheet-copy"><span className="eyebrow">{service.tag}</span><h3>{service.title}</h3><p>{service.description}</p><a href="#enquiry" onClick={() => { window.dispatchEvent(new CustomEvent("duotek:select-service", { detail: service.title })); track("start_project_click", { cta_location: "service", service_type: service.title }); }}>Discuss this service <ArrowUpRight size={16}/></a></div><div className="sheet-art"><div className="sheet-image"><Image src={serviceVisuals[i][0]} alt={serviceVisuals[i][1]} fill sizes="(max-width: 760px) 90vw, 50vw" unoptimized /></div><span className="sheet-art-label">{scopes[i]}</span><span className="sheet-orbit" aria-hidden="true">✳</span></div></div>
      <div className="sheet-foot"><span>{cardFooters[i]}</span><span>DUOTEK SOFTWARE</span></div>
    </article>)}</div></section>;
}

export function Process() {
  const canvasRef = useRef<HTMLDivElement>(null);
  const progressPathRef = useRef<SVGPathElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const path = progressPathRef.current;
    if (!canvas || !path || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const length = path.getTotalLength();
    path.style.strokeDasharray = `${length}`;
    const update = () => {
      const bounds = canvas.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, (innerHeight * 0.82 - bounds.top) / (bounds.height + innerHeight * 0.45)));
      path.style.strokeDashoffset = `${length * (1 - progress)}`;
    };
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => { removeEventListener("scroll", update); removeEventListener("resize", update); };
  }, []);
  return <section className="process-journey" id="process"><div className="process-heading"><span className="eyebrow">A clear path · 02—05</span><h2>Good work moves<br /><em>with purpose.</em></h2><p>Four considered steps, from the first conversation to the moment your new digital experience is ready to meet the world.</p><span className="process-side-note">DUBAI STUDIO<br />BUILT AROUND YOUR BUSINESS</span></div><div className="process-canvas" ref={canvasRef}><svg className="journey-path" viewBox="0 0 1000 1050" preserveAspectRatio="none" aria-hidden="true"><path d="M90 95 C480 30 710 240 435 360 S150 500 480 590 S780 780 440 960"/><path ref={progressPathRef} className="path-progress" d="M90 95 C480 30 710 240 435 360 S150 500 480 590 S780 780 440 960"/></svg>{steps.map(([number, title, description], i) => <article className={`process-ticket process-ticket-${i + 1}`} key={number}><span className="ticket-hole"/><div className="ticket-top"><span>PHASE {number}</span><span>DUOTEK / STUDIO</span></div><h3>{title.replace(" & Support", "")}</h3><p>{description}</p><span className="ticket-stamp">{number}<i> / 04</i></span><span className="ticket-edge"/></article>)}<span className="process-finish">Ready when you are <ArrowRight size={17}/></span></div></section>;
}
