"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { projects, type ProjectAction } from "@/content/projects";
import { track } from "@/lib/analytics";

gsap.registerPlugin(ScrollTrigger);

function AppleIcon() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" className="work-store-icon">
      <path
        fill="currentColor"
        d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43Zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45Z"
      />
    </svg>
  );
}

function PlayStoreIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" className="work-store-icon">
      <path
        fill="#4285F4"
        d="M3.609 1.814 13.792 12 3.61 22.186a1.99 1.99 0 0 1-.61-1.446V3.26c0-.558.234-1.062.609-1.446Z"
      />
      <path
        fill="#FBBC05"
        d="M17.203 15.411 13.792 12l3.411-3.411 3.854 2.203c1.096.626 1.096 1.79 0 2.416l-3.854 2.203Z"
      />
      <path
        fill="#EA4335"
        d="M17.203 15.411 13.792 12 3.61 22.186c.449.455 1.158.54 1.912.109l11.681-6.684Z"
      />
      <path
        fill="#34A853"
        d="M17.203 8.589 5.522 1.905c-.754-.431-1.463-.346-1.912.109L13.792 12l3.411-3.411Z"
      />
    </svg>
  );
}

function ActionButton({ action }: { action: ProjectAction }) {
  if (action.kind === "website") {
    return (
      <a
        className="work-link-primary"
        href={action.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={action.ariaLabel}
      >
        <span>{action.label}</span>
        <ArrowUpRight size={15} aria-hidden="true" />
      </a>
    );
  }

  return (
    <a
      className="work-store-link"
      href={action.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={action.ariaLabel}
    >
      {action.kind === "app-store" ? <AppleIcon /> : <PlayStoreIcon />}
      <span>{action.label}</span>
      <ArrowUpRight size={13} aria-hidden="true" className="work-store-arrow" />
    </a>
  );
}

export function WorkShowcase() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const cards = [...section.querySelectorAll<HTMLElement>(".work-entry")];

    let observer: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const title = entry.target.getAttribute("data-project-name") || "Selected Work";
              track("portfolio_view", { project_name: title });
              observer?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.25 }
      );
      cards.forEach((card) => observer?.observe(card));
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      return () => observer?.disconnect();
    }

    const ctx = gsap.context(() => {
      const headItems = section.querySelectorAll<HTMLElement>(".work-head-anim");
      if (headItems.length) {
        gsap.from(headItems, {
          y: 22,
          opacity: 0,
          duration: 0.75,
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

      cards.forEach((card) => {
        const media = card.querySelector<HTMLElement>(".work-media-frame");
        const picture = card.querySelector<HTMLElement>(".work-media-frame picture");
        const meta = card.querySelector<HTMLElement>(".work-bar");

        if (media) {
          gsap.from(media, {
            clipPath: "inset(6% 0% 8% 0% round 4px)",
            opacity: 0,
            y: 28,
            duration: 0.9,
            ease: "power3.out",
            clearProps: "opacity,transform,clipPath",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              once: true,
            },
          });
        }

        if (picture) {
          gsap.from(picture, {
            scale: 1.045,
            duration: 1.05,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              once: true,
            },
          });
        }

        if (meta) {
          gsap.from(meta, {
            y: 16,
            opacity: 0,
            duration: 0.65,
            delay: 0.12,
            ease: "power2.out",
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              once: true,
            },
          });
        }
      });
    }, section);

    return () => {
      observer?.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} className="work-section" id="work" aria-labelledby="work-heading">
      <div className="container">
        <header className="work-head">
          <div className="work-head-title work-head-anim">
            <span className="eyebrow">03 — SELECTED ENGINEERING WORK</span>
            <h2 id="work-heading">
              BUILT FOR THE
              <br />
              <em>REAL WORLD.</em>
            </h2>
          </div>
          <p className="work-head-copy work-head-anim">
            Explore projects delivered by Duotek Software and the engineering experience behind our team.
          </p>
        </header>

        <div className="work-gallery">
          {projects.map((project) => (
            <article
              key={project.id}
              data-project-name={project.name}
              className={`work-entry is-${project.layout}`}
              aria-labelledby={`work-title-${project.id}`}
            >
              <figure className="work-media-frame">
                <picture>
                  <source
                    media="(max-width: 767px)"
                    type="image/webp"
                    srcSet={project.imageMobile}
                    width={project.mobileWidth}
                    height={project.mobileHeight}
                  />
                  <source
                    media="(max-width: 1100px)"
                    type="image/webp"
                    srcSet={`${project.imageMedium} 960w, ${project.image} ${project.width}w`}
                    sizes="(max-width: 767px) 100vw, 94vw"
                  />
                  <img
                    src={project.image}
                    width={project.width}
                    height={project.height}
                    alt={project.alt}
                    loading="lazy"
                    decoding="async"
                    sizes={
                      project.layout === "pair"
                        ? "(max-width: 767px) 92vw, 46vw"
                        : "(max-width: 767px) 92vw, 94vw"
                    }
                  />
                </picture>
              </figure>

              <div className="work-bar">
                <div className="work-meta-col">
                  <div className="work-meta-tags">
                    <span className="work-num">{project.number}</span>
                    <span className="work-cat">{project.category}</span>
                    <span
                      className={`work-attribution${
                        project.attribution === "Duotek Project" ? " is-duotek" : ""
                      }`}
                    >
                      {project.attribution}
                    </span>
                  </div>

                  <h3 id={`work-title-${project.id}`}>{project.name}</h3>
                  <p className="work-desc">{project.description}</p>
                </div>

                <div className="work-actions">
                  {project.actions.map((action) => (
                    <ActionButton key={`${project.id}-${action.kind}`} action={action} />
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
