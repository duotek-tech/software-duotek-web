"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Image from "next/image";
import { TrackedLink } from "@/components/tracked-link";
import { site } from "@/config/site";
import { onScrollFrame } from "@/lib/scroll-frame";

const NAV_LINKS = [
  { id: "process", label: "Process" },
  { id: "work", label: "Work" },
  { id: "services", label: "Services" },
  { id: "why-duotek", label: "About" },
  { id: "faq", label: "FAQ" },
] as const;

const SPY_IDS = ["home", ...NAV_LINKS.map(({ id }) => id), "enquiry"] as const;

export function SiteHeader({ internalPage = false }: { internalPage?: boolean }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);

  // The current section is the last one whose top has passed the upper part of the viewport.
  useEffect(() => {
    if (internalPage) return;
    const sections = SPY_IDS.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => Boolean(el));
    return onScrollFrame(() => {
      const line = window.innerHeight * 0.4;
      const current = sections.filter((el) => el.getBoundingClientRect().top <= line).at(-1);
      setActive(current?.id ?? "home");
    });
  }, [internalPage]);

  // Scroll lock, Escape and focus trap while the menu is open
  useEffect(() => {
    if (!open) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        menuButtonRef.current?.focus();
      }
      return;
    }

    wasOpenRef.current = true;
    const { overflow } = document.documentElement.style;
    document.documentElement.style.overflow = "hidden";
    const focusFrame = requestAnimationFrame(() => closeButtonRef.current?.focus());

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = drawerRef.current?.querySelectorAll<HTMLElement>("a[href], button");
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      cancelAnimationFrame(focusFrame);
      window.removeEventListener("keydown", onKeyDown);
      document.documentElement.style.overflow = overflow;
    };
  }, [open]);

  // Close the menu if the viewport grows past the mobile layout
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 900px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  const href = (id: string) => (internalPage ? (id === "home" ? "/" : `/#${id}`) : `#${id}`);
  const close = () => setOpen(false);

  const brand = (
    <>
      <Image src="/icons/duotek-mark.png" width={30} height={30} alt="" />
      <span>
        Duotek<span className="nav-brand-extra"> Software</span>
      </span>
      <span className="sr-only"> — Home</span>
    </>
  );

  return (
    <>
      <header className="site-header">
        <div className="nav-bar">
          <a className="nav-brand" href={href("home")}>
            {brand}
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            {NAV_LINKS.map(({ id, label }) => {
              const isActive = !internalPage && active === id;
              return (
                <a
                  key={id}
                  href={href(id)}
                  className={isActive ? "is-active" : undefined}
                  aria-current={isActive ? "location" : undefined}
                >
                  {label}
                </a>
              );
            })}
          </nav>

          <TrackedLink className="btn btn-primary nav-cta" href={href("enquiry")} event="start_project_click" location="navigation">
            <span>Start a project</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </TrackedLink>

          <button
            ref={menuButtonRef}
            type="button"
            className="nav-menu-button"
            aria-label="Open navigation menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
          >
            <Menu size={20} aria-hidden="true" />
          </button>
        </div>
      </header>

      <div
        ref={drawerRef}
        id="mobile-menu"
        className={`mobile-menu${open ? " is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        inert={!open}
      >
        <div className="mobile-menu-top">
          <a className="nav-brand" href={href("home")} onClick={close}>
            {brand}
          </a>
          <button ref={closeButtonRef} type="button" className="nav-menu-button" aria-label="Close navigation menu" onClick={close}>
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile navigation">
          {NAV_LINKS.map(({ id, label }) => (
            <a key={id} href={href(id)} onClick={close}>
              {label}
            </a>
          ))}
        </nav>

        <div className="mobile-menu-foot" onClick={close}>
          <TrackedLink className="btn btn-primary" href={href("enquiry")} event="start_project_click" location="mobile_navigation">
            <span>Start a project</span>
            <ArrowUpRight size={18} aria-hidden="true" />
          </TrackedLink>
          <p>
            {site.email}
            <br />
            Dubai, United Arab Emirates
          </p>
        </div>
      </div>
    </>
  );
}
