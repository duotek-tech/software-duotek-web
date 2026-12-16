"use client";
import { useEffect, useRef, useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { whatsappUrl } from "@/config/site";
import { loadAnalytics, track } from "@/lib/analytics";
import { WorkShowcase } from "@/components/work-showcase";
import { AboutSection } from "@/components/about-section";
import { FaqSection } from "@/components/faq-section";
import { EnquirySection } from "@/components/enquiry-section";
import { FooterSection } from "@/components/footer-section";

export function Header() {
  return <SiteHeader />;
}
export function Work() {
  return <WorkShowcase />;
}
export function Why() {
  return <AboutSection />;
}
export function FAQ() {
  return <FaqSection />;
}
export function Enquiry() {
  return <EnquirySection />;
}
export function Footer() {
  return <FooterSection />;
}
export function FloatingWhatsApp(){return <a className="floating-whatsapp" href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Chat with Duotek Software on WhatsApp" onClick={()=>track("whatsapp_click",{cta_location:"floating"})}><WhatsAppIcon/> <span>WhatsApp</span></a>}
function WhatsAppIcon(){return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.52 3.48A11.86 11.86 0 0 0 12.08 0C5.5 0 .15 5.35.15 11.93c0 2.1.55 4.15 1.6 5.95L.05 24l6.27-1.64a11.9 11.9 0 0 0 5.76 1.47h.01c6.58 0 11.93-5.35 11.93-11.93a11.86 11.86 0 0 0-3.5-8.42ZM12.09 21.8a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.72.98.99-3.63-.24-.37a9.88 9.88 0 1 1 8.37 4.61Zm5.42-7.4c-.3-.15-1.75-.86-2.02-.96-.27-.1-.46-.15-.66.15-.2.3-.76.96-.93 1.16-.17.2-.34.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.6.13-.13.3-.34.45-.5.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.66-1.6-.91-2.2-.24-.58-.48-.5-.66-.5h-.56c-.2 0-.52.07-.79.37-.27.3-1.03 1.01-1.03 2.46s1.06 2.85 1.2 3.05c.15.2 2.08 3.18 5.04 4.46.7.3 1.25.49 1.68.62.7.22 1.35.19 1.86.12.57-.09 1.75-.72 2-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"/></svg>}
export function ConsentBanner() {
  const [show, setShow] = useState(false);
  const bannerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      let consent: string | null = null;
      try {
        consent = localStorage.getItem("duotek-analytics-consent");
      } catch {}
      setShow(!consent);
      if (consent === "accepted") loadAnalytics();
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  // Measure live banner height dynamically so floating controls avoid collisions without fixed magic numbers
  useEffect(() => {
    const root = document.documentElement;
    if (!show || !bannerRef.current) {
      root.style.removeProperty("--consent-height");
      return;
    }

    const syncHeight = () => {
      if (bannerRef.current) {
        root.style.setProperty("--consent-height", `${Math.ceil(bannerRef.current.offsetHeight)}px`);
      }
    };

    syncHeight();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(syncHeight) : null;
    ro?.observe(bannerRef.current);
    window.addEventListener("resize", syncHeight, { passive: true });

    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", syncHeight);
      root.style.removeProperty("--consent-height");
    };
  }, [show]);

  function choose(v: "accepted" | "rejected") {
    try {
      localStorage.setItem("duotek-analytics-consent", v);
    } catch {}
    setShow(false);
    if (v === "accepted") loadAnalytics();
  }

  return show ? (
    <aside ref={bannerRef} className="consent" aria-label="Privacy preferences">
      <div>
        <b>Privacy choices</b>
        <p>
          Optional analytics help us understand website use. Enquiry forms work without analytics. Read our{" "}
          <a href="/privacy/">Privacy Policy</a>.
        </p>
      </div>
      <div>
        <button type="button" onClick={() => choose("rejected")}>
          Essential only
        </button>
        <button type="button" onClick={() => choose("accepted")}>
          Allow analytics
        </button>
      </div>
    </aside>
  ) : null;
}
