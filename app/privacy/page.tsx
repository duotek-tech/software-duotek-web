import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { site } from "@/config/site";
import { SiteHeader } from "@/components/site-header";
import { FooterSection } from "@/components/footer-section";
import "../globals.css";

export const metadata: Metadata = {
  title: "Privacy Policy | Duotek Software",
  description:
    "How Duotek Software handles project enquiry submissions and optional privacy-first analytics across software.duotek.ae.",
  robots: { index: false, follow: true },
  alternates: { canonical: "https://software.duotek.ae/privacy/" },
  openGraph: {
    title: "Privacy Policy | Duotek Software",
    description:
      "How Duotek Software handles project enquiry submissions and optional analytics.",
    url: "https://software.duotek.ae/privacy/",
    siteName: site.name,
    type: "website",
    images: [{ url: site.ogImage, width: 1200, height: 630, type: "image/jpeg", alt: "Duotek Software Privacy Policy" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | Duotek Software",
    description: "How Duotek Software handles project enquiry submissions and optional analytics.",
    images: [site.ogImage],
  },
};

const POLICY_ITEMS = [
  {
    num: "01",
    title: "Information submitted through this website",
    body: "When you send a project enquiry, you may provide your name, optional company name, email address, optional telephone number, selected services and project requirements. The form uses Web3Forms to transmit your enquiry to Duotek. Your enquiry is also saved in a Google Sheet that only the responsible Duotek staff can open, together with the page you used and the website that brought you here. Do not include passwords, access credentials or sensitive personal information.",
  },
  {
    num: "02",
    title: "How submitted information is used",
    body: "Enquiry information is used to review and respond to your request and discuss the requested digital service. Personal information from forms is not sent to Google Analytics.",
  },
  {
    num: "03",
    title: "Optional analytics",
    body: "Google Analytics 4 and its cookies are loaded only if you choose “Accept all cookies” in the message on this website. If you choose “Accept only essential”, the analytics script is not loaded. Your choice is stored in this browser using local storage.",
  },
  {
    num: "04",
    title: "External services and links",
    body: "Form submissions are processed through Web3Forms and Google Sheets. Optional analytics is provided by Google. Links to WhatsApp, Instagram, Facebook and the Duotek Group website are governed by those services’ own privacy policies.",
  },
] as const;

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader internalPage />
      <main className="legal-page">
        <article className="container legal-article" aria-labelledby="privacy-heading">
          <header className="legal-header">
            <h1 id="privacy-heading">
              PRIVACY
              <br />
              <em>POLICY.</em>
            </h1>
            <p className="legal-lead">
              This Privacy Policy explains how the Duotek Software website handles information submitted through its
              project enquiry form and optional analytics.
            </p>
          </header>

          <div className="legal-sections">
            {POLICY_ITEMS.map((item) => (
              <section key={item.num} className="legal-section-row">
                <span className="legal-num" aria-hidden="true">
                  {item.num}
                </span>
                <div className="legal-copy">
                  <h2>{item.title}</h2>
                  <p>{item.body}</p>
                </div>
              </section>
            ))}

            <section className="legal-section-row">
              <span className="legal-num" aria-hidden="true">
                05
              </span>
              <div className="legal-copy">
                <h2>Privacy questions</h2>
                <p>
                  For questions about an enquiry or information submitted to Duotek, email{" "}
                  <a className="legal-inline-link" href={`mailto:${site.email}`}>
                    {site.email}
                  </a>{" "}
                  or call{" "}
                  <a className="legal-inline-link" href={`tel:${site.phoneTel}`}>
                    {site.phone}
                  </a>
                  .
                </p>
              </div>
            </section>
          </div>

          <footer className="legal-foot">
            <p>
              This Privacy Policy describes current website behaviour. Contact Duotek for questions or requests
              concerning information submitted to the company.
            </p>
            <Link className="btn btn-primary" href="/">
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Back to homepage</span>
            </Link>
          </footer>
        </article>
      </main>
      <FooterSection internalPage />
    </>
  );
}
