"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Image from "next/image";
import { site } from "@/config/site";
import { track } from "@/lib/analytics";

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

const NAV_LINKS = [
  { id: "services", label: "Services", href: "#services" },
  { id: "process", label: "Process", href: "#process" },
  { id: "work", label: "Work", href: "#work" },
  { id: "why-duotek", label: "About", href: "#why-duotek" },
  { id: "faq", label: "FAQ", href: "#faq" },
] as const;

type SectionId = "home" | (typeof NAV_LINKS)[number]["id"];

/**
 * Option 02 — Minimal Split Floating Navigation.
 * Three independent floating charcoal/accent containers on desktop, plus a compact
 * split header and full-screen editorial drawer with focus trap and scroll lock on mobile.
 */
export function SiteHeader({ internalPage = false }: { internalPage?: boolean }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<SectionId>("home");
  const [scrolled, setScrolled] = useState(false);
  const [pillRect, setPillRect] = useState<{ left: number; width: number; visible: boolean }>({
    left: 0,
    width: 0,
    visible: false,
  });

  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const linkRefs = useRef<Partial<Record<(typeof NAV_LINKS)[number]["id"], HTMLAnchorElement>>>({});
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);

  // Coordinated initial reveal with hero entrance (homepage only)
  useIsomorphicLayoutEffect(() => {
    if (internalPage) return;
    const header = headerRef.current;
    if (!header) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hasSectionHash = Boolean(window.location.hash && window.location.hash !== "#home");
    if (reducedMotion || hasSectionHash || window.scrollY > 40) {
      return;
    }

    const targets = Array.from(
      header.querySelectorAll<HTMLElement>(".nav-brand-pill, .nav-center-pill, .nav-right-cluster")
    ).filter((el) => window.getComputedStyle(el).display !== "none");

    if (!targets.length) return;

    const isMobile = window.innerWidth < 768;
    let tl: gsap.core.Timeline | null = null;

    const ctx = gsap.context(() => {
      tl = gsap.timeline({ delay: isMobile ? 0.64 : 0.76 });
      tl.fromTo(
        targets,
        { y: -12, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: isMobile ? 0.48 : 0.52,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );
    }, header);

    const onAccel = () => {
      if (tl && tl.isActive()) {
        tl.timeScale(4.2);
      } else if (tl) {
        tl.progress(1);
      }
    };

    const onSnap = () => {
      if (tl) {
        tl.progress(1).kill();
      }
    };

    window.addEventListener("duotek:hero-entrance-accel", onAccel);
    window.addEventListener("duotek:hero-entrance-snap", onSnap);

    return () => {
      window.removeEventListener("duotek:hero-entrance-accel", onAccel);
      window.removeEventListener("duotek:hero-entrance-snap", onSnap);
      ctx.revert();
    };
  }, [internalPage]);

  // rAF-batched unified scroll compactness & section scrollspy listener
  useEffect(() => {
    const trackedIds = ["home", ...NAV_LINKS.map((l) => l.id), "enquiry"] as const;
    const sectionEls = trackedIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    let scrollRaf = 0;

    const measureAndSync = () => {
      scrollRaf = 0;
      setScrolled(window.scrollY > 28);

      if (!sectionEls.length) return;
      const vh = window.innerHeight;
      const bandTop = Math.min(88, vh * 0.14);
      const bandBottom = vh * 0.9;

      // Batch all geometry reads before React state updates
      const rects = sectionEls.map((el) => ({ id: el.id, rect: el.getBoundingClientRect() }));

      let bestId: string = "home";
      let bestVisiblePx = -1;

      for (const item of rects) {
        const visiblePx = Math.max(0, Math.min(item.rect.bottom, bandBottom) - Math.max(item.rect.top, bandTop));
        if (visiblePx > bestVisiblePx) {
          bestVisiblePx = visiblePx;
          bestId = item.id;
        }
      }

      if (bestId === "enquiry") {
        setActive("home");
        return;
      }
      if (bestId === "home" || NAV_LINKS.some((l) => l.id === bestId)) {
        setActive(bestId as SectionId);
      }
    };

    const scheduleSync = () => {
      if (scrollRaf) return;
      scrollRaf = requestAnimationFrame(measureAndSync);
    };

    measureAndSync();
    window.addEventListener("scroll", scheduleSync, { passive: true });
    window.addEventListener("resize", scheduleSync, { passive: true });
    return () => {
      cancelAnimationFrame(scrollRaf);
      window.removeEventListener("scroll", scheduleSync);
      window.removeEventListener("resize", scheduleSync);
    };
  }, []);

  // Measure active link rectangle inside the center floating pill
  const syncIndicator = useCallback(() => {
    const navEl = navRef.current;
    const targetLink = active === "home" ? undefined : linkRefs.current[active];
    if (!navEl || !targetLink) {
      setPillRect((prev) => (prev.visible ? { ...prev, visible: false } : prev));
      return;
    }

    const left = targetLink.offsetLeft;
    const width = targetLink.offsetWidth;
    setPillRect((prev) => {
      if (prev.visible && Math.abs(prev.left - left) < 0.5 && Math.abs(prev.width - width) < 0.5) {
        return prev;
      }
      return { left, width, visible: true };
    });
  }, [active]);

  useLayoutEffect(() => {
    syncIndicator();
  }, [syncIndicator, scrolled]);

  useEffect(() => {
    const navEl = navRef.current;
    if (!navEl) return;

    let raf = 0;
    const schedule = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(syncIndicator);
    };

    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(schedule) : null;
    ro?.observe(navEl);
    window.addEventListener("resize", schedule, { passive: true });
    document.fonts?.ready.then(schedule).catch(() => {});

    return () => {
      cancelAnimationFrame(raf);
      ro?.disconnect();
      window.removeEventListener("resize", schedule);
    };
  }, [syncIndicator]);

  // Body scroll lock, Escape handling, and focus trap while mobile drawer is open
  useEffect(() => {
    if (open) {
      wasOpenRef.current = true;
      const prevHtmlOverflow = document.documentElement.style.overflow;
      const prevBodyOverflow = document.body.style.overflow;
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";

      const focusTimer = requestAnimationFrame(() => {
        closeButtonRef.current?.focus();
      });

      const onKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Escape") {
          event.preventDefault();
          setOpen(false);
          return;
        }
        if (event.key === "Tab" && drawerRef.current) {
          const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          );
          if (!focusables.length) return;
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        }
      };

      window.addEventListener("keydown", onKeyDown);
      return () => {
        cancelAnimationFrame(focusTimer);
        window.removeEventListener("keydown", onKeyDown);
        document.documentElement.style.overflow = prevHtmlOverflow;
        document.body.style.overflow = prevBodyOverflow;
      };
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      menuButtonRef.current?.focus();
    }
  }, [open]);

  // Auto-close mobile drawer if viewport expands past mobile breakpoint
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 900px)");
    const onChange = (ev: MediaQueryListEvent) => {
      if (ev.matches) setOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const handleLinkClick = () => {
    setOpen(false);
  };

  const resolveHref = (hash: string) =>
    internalPage ? (hash === "#home" ? "/" : `/${hash}`) : hash;

  return (
    <>
      <header ref={headerRef} className={`site-header-split${scrolled ? " is-scrolled" : ""}`}>
        <div className="nav-split-shell">
          {/* Left Floating Brand Container */}
          <a className="nav-brand-pill" href={resolveHref("#home")}>
            <Image src="/icons/duotek-mark.png" width={32} height={32} alt="" />
            <span>
              <b>Duotek Software</b>
              <small aria-hidden="true">DUBAI · UAE</small>
            </span>
            <span className="sr-only"> — Home</span>
          </a>

          {/* Center Floating Pill Navigation (Desktop >= 900px) */}
          <nav ref={navRef} className="nav-center-pill" aria-label="Primary navigation">
            <span
              className={`nav-active-indicator${pillRect.visible ? " is-visible" : ""}`}
              style={{
                transform: `translate3d(${pillRect.left}px, 0, 0)`,
                width: `${pillRect.width}px`,
              }}
              aria-hidden="true"
            />
            {NAV_LINKS.map((item) => {
              const isActive = !internalPage && active === item.id;
              return (
                <a
                  key={item.id}
                  ref={(el) => {
                    if (el) linkRefs.current[item.id] = el;
                  }}
                  href={resolveHref(item.href)}
                  className={isActive ? "is-active" : undefined}
                  aria-current={isActive ? "location" : undefined}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right Independent Primary CTA + Mobile Trigger Cluster */}
          <div className="nav-right-cluster">
            <a
              className="nav-cta-pill"
              href={resolveHref("#enquiry")}
              aria-label="Start a Project"
              onClick={() => track("start_project_click", { cta_location: "navigation" })}
            >
              <span>Start a Project</span>
              <span className="nav-cta-arrow" aria-hidden="true">
                <ArrowUpRight size={15} />
              </span>
            </a>

            <button
              ref={menuButtonRef}
              id="menu-button"
              type="button"
              className="nav-menu-trigger"
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={open}
              aria-controls="mobile-nav-overlay"
              onClick={() => setOpen((prev) => !prev)}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Editorial Mobile Navigation Drawer */}
      <div
        ref={drawerRef}
        id="mobile-nav-overlay"
        className={`mobile-editorial-nav${open ? " is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        aria-hidden={!open}
      >
        <div className="mobile-drawer-top">
          <a
            className="nav-brand-pill"
            href={resolveHref("#home")}
            onClick={handleLinkClick}
            tabIndex={open ? 0 : -1}
          >
            <Image src="/icons/duotek-mark.png" width={32} height={32} alt="" />
            <span>
              <b>Duotek Software</b>
              <small aria-hidden="true">DUBAI · UAE</small>
            </span>
            <span className="sr-only"> — Home</span>
          </a>

          <button
            ref={closeButtonRef}
            type="button"
            className="nav-menu-trigger is-close"
            aria-label="Close navigation menu"
            onClick={() => setOpen(false)}
            tabIndex={open ? 0 : -1}
          >
            <X size={20} />
          </button>
        </div>

        <nav className="mobile-drawer-links" aria-label="Mobile navigation">
          {NAV_LINKS.map((item, idx) => (
            <a
              key={item.id}
              href={resolveHref(item.href)}
              className={!internalPage && active === item.id ? "is-active" : undefined}
              onClick={handleLinkClick}
              tabIndex={open ? 0 : -1}
              style={{ transitionDelay: open ? `${70 + idx * 45}ms` : "0ms" }}
            >
              <span className="mobile-drawer-num">0{idx + 1}</span>
              <span className="mobile-drawer-label">{item.label}</span>
              <ArrowUpRight className="mobile-drawer-arrow" size={22} aria-hidden="true" />
            </a>
          ))}
        </nav>

        <div
          className="mobile-drawer-foot"
          style={{ transitionDelay: open ? "310ms" : "0ms" }}
        >
          <a
            className="mobile-drawer-cta"
            href={resolveHref("#enquiry")}
            tabIndex={open ? 0 : -1}
            onClick={() => {
              handleLinkClick();
              track("start_project_click", { cta_location: "mobile_navigation" });
            }}
          >
            <span>Start a Project</span>
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>

          <div className="mobile-drawer-meta">
            <span>{site.email}</span>
            <span>Dubai, United Arab Emirates</span>
          </div>
        </div>
      </div>
    </>
  );
}
