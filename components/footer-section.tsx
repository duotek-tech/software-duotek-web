import { ArrowUp, ArrowUpRight } from "lucide-react";
import { TrackedLink } from "@/components/tracked-link";
import { site, whatsappUrl } from "@/config/site";

export function FooterSection({ internalPage = false }: { internalPage?: boolean }) {
  const section = (hash: string) => (internalPage ? `/${hash}` : hash);
  const external = { target: "_blank", rel: "noopener noreferrer" } as const;

  return (
    <footer className="site-footer" aria-label="Site footer">
      <div className="container">
        <h2 className="sr-only">Footer navigation and contact information</h2>
        <div className="footer-top">
          <p className="footer-statement">Good things start with a conversation.</p>

          <div className="footer-columns">
            <nav aria-label="Footer sections">
              <h3>Explore</h3>
              <a href={section("#process")}>Process</a>
              <a href={section("#work")}>Our work</a>
              <a href={section("#services")}>Services</a>
              <a href={section("#why-duotek")}>About</a>
              <a href={section("#faq")}>FAQ</a>
            </nav>

            <div>
              <h3>Connect</h3>
              <TrackedLink href={`mailto:${site.email}`} event="email_click" location="footer">
                {site.email}
              </TrackedLink>
              <TrackedLink href={`tel:${site.phoneTel}`} event="phone_click" location="footer">
                {site.phone}
              </TrackedLink>
              <TrackedLink href={whatsappUrl} {...external} event="whatsapp_click" location="footer">
                WhatsApp
              </TrackedLink>
              <a href={site.instagram} {...external}>
                Instagram
              </a>
              <a href={site.facebook} {...external}>
                Facebook
              </a>
            </div>

            <div>
              <h3>Company</h3>
              <TrackedLink href={site.parentUrl} {...external} event="parent_website_click" location="footer">
                Duotek Group <ArrowUpRight size={14} aria-hidden="true" />
              </TrackedLink>
              <a href="/privacy/">Privacy Policy</a>
              <span>Dubai, UAE</span>
            </div>
          </div>
        </div>

        <p className="footer-wordmark" aria-hidden="true">
          DUOTEK
        </p>

        <div className="footer-legal">
          <span>© {new Date().getFullYear()} {site.legalName}. All rights reserved.</span>
          <span>Part of Duotek Group · Dubai, United Arab Emirates</span>
          <a href="#top">
            Back to top <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
