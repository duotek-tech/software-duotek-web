"use client";

import Image from "next/image";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { site, whatsappUrl } from "@/config/site";
import { track } from "@/lib/analytics";

export function FooterSection({ internalPage = false }: { internalPage?: boolean }) {
  const resolveHref = (hash: string) =>
    internalPage ? (hash === "#home" ? "/" : `/${hash}`) : hash;

  const handleBackToTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <footer className="site-footer" aria-label="Site footer">
      <div className="container">
        {/* Compact brand opening strip */}
        <div className="footer-opening">
          <div className="footer-opening-copy">
            <a className="footer-brand-mark" href={resolveHref("#home")}>
              <Image
                src="/icons/duotek-mark.png"
                width={30}
                height={30}
                alt="Duotek Software mark"
              />
              <span aria-hidden="true">DUBAI · UNITED ARAB EMIRATES</span>
              <span className="sr-only">Duotek Software — Return to top</span>
            </a>
            <p className="footer-statement">Good things start with a conversation.</p>
          </div>

          <a
            className="footer-circle-cta"
            href={resolveHref("#enquiry")}
            aria-label="Start a project enquiry"
            onClick={() => track("start_project_click", { cta_location: "footer" })}
          >
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>

        {/* Verified Navigation & Contact Columns */}
        <h2 className="sr-only">Footer navigation and contact information</h2>
        <div className="footer-columns">
          <div className="footer-col">
            <h3>Explore</h3>
            <nav aria-label="Footer sections">
              <a href={resolveHref("#services")}>Services</a>
              <a href={resolveHref("#work")}>Our Work</a>
              <a href={resolveHref("#process")}>Process</a>
              <a href={resolveHref("#why-duotek")}>About</a>
              <a href={resolveHref("#faq")}>FAQ</a>
            </nav>
          </div>

          <div className="footer-col">
            <h3>Connect</h3>
            <div className="footer-links">
              <a
                href={`mailto:${site.email}`}
                onClick={() => track("email_click", { cta_location: "footer" })}
              >
                Email · {site.email}
              </a>
              <a
                href={`tel:${site.phoneTel}`}
                onClick={() => track("phone_click", { cta_location: "footer" })}
              >
                {site.phone}
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track("whatsapp_click", { cta_location: "footer" })}
              >
                WhatsApp
              </a>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
              <a href={site.facebook} target="_blank" rel="noopener noreferrer">
                Facebook
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h3>Company</h3>
            <div className="footer-links">
              <a
                href={site.parentUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track("parent_website_click", { cta_location: "footer" })}
              >
                <span>Duotek Group</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <a href="/privacy/">Privacy Policy</a>
              <span className="footer-location">Dubai, UAE</span>
            </div>
          </div>
        </div>

        {/* Wordmark Typographic Conclusion */}
        <div className="footer-wordmark-block" aria-hidden="true">
          <span className="footer-wordmark-kicker">DESIGN · ENGINEERING · TECHNOLOGY</span>
          <span className="footer-wordmark-main">DUOTEK</span>
          <span className="footer-wordmark-sub">SOFTWARE</span>
        </div>

        {/* Bottom Legal & Back to Top Row */}
        <div className="footer-legal-row">
          <span>© 2026 Duotek Software. All rights reserved.</span>
          <div className="footer-legal-right">
            <span>Part of Duotek Group · Dubai, United Arab Emirates</span>
            <button
              type="button"
              className="footer-back-top"
              onClick={handleBackToTop}
              aria-label="Back to top"
            >
              <span>Back to top</span>
              <ArrowUp size={13} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
