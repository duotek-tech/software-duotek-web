"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";
import { onScrollFrame } from "@/lib/scroll-frame";

/**
 * Page-wide motion for the server-rendered sections below the film: one-time reveals, the stacking work cards and
 * the manifesto that fills in as it is read. Content stays fully visible when this never runs.
 */
export function MotionLayer() {
  useEffect(() => {
    const cards = [...document.querySelectorAll<HTMLElement>("[data-project-name]")];
    const seen = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          track("portfolio_view", { project_name: entry.target.getAttribute("data-project-name") ?? "Selected Work" });
          seen.unobserve(entry.target);
        }
      },
      { threshold: 0.25 }
    );
    cards.forEach((card) => seen.observe(card));

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => seen.disconnect();

    const reveal = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          reveal.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 }
    );
    document.querySelectorAll("[data-reveal]").forEach((element) => reveal.observe(element));

    const manifesto = document.querySelector<HTMLElement>("[data-manifesto]");
    const words = manifesto ? [...manifesto.querySelectorAll<HTMLElement>("span")] : [];

    const stop = onScrollFrame(() => {
      const viewport = window.innerHeight;

      cards.forEach((card, index) => {
        const next = cards[index + 1];
        if (!next) return;
        const covered = 1 - next.getBoundingClientRect().top / viewport;
        card.style.setProperty("--covered", Math.min(1, Math.max(0, covered)).toFixed(3));
      });

      if (manifesto) {
        const { top, height } = manifesto.getBoundingClientRect();
        const read = (viewport * 0.86 - top) / (height + viewport * 0.36);
        words.forEach((word, index) => word.classList.toggle("is-read", read * words.length > index));
      }
    });

    return () => {
      seen.disconnect();
      reveal.disconnect();
      stop();
    };
  }, []);

  return null;
}
