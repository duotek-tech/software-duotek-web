import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { FooterSection } from "@/components/footer-section";
import "./globals.css";

export const metadata: Metadata = {
  title: "404 — Page Not Found | Duotek Software",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <>
      <SiteHeader internalPage />
      <main className="not-found-stage">
        <div className="container not-found-inner">
          <span className="eyebrow">404 · PAGE NOT FOUND</span>
          <h1>
            PAGE NOT
            <br />
            <em>FOUND.</em>
          </h1>
          <p>
            The address may have moved, changed, or is no longer available on software.duotek.ae.
          </p>
          <div className="not-found-actions">
            <Link href="/" className="hero-btn-primary">
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Return to homepage</span>
            </Link>
            <Link href="/#enquiry" className="hero-btn-outline">
              <span>Start a project</span>
            </Link>
          </div>
        </div>
      </main>
      <FooterSection internalPage />
    </>
  );
}
