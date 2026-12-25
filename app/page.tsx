import type { Metadata } from "next";
import { AboutSection } from "@/components/about-section";
import { EnquirySection } from "@/components/enquiry-section";
import { FaqSection } from "@/components/faq-section";
import { FilmHero } from "@/components/film-hero";
import { FooterSection } from "@/components/footer-section";
import { MotionLayer } from "@/components/motion-layer";
import { ServicesSection } from "@/components/services-section";
import { SiteHeader } from "@/components/site-header";
import { ConsentBanner, FloatingWhatsApp } from "@/components/site-interactions";
import { WorkSection } from "@/components/work-section";
import { site } from "@/config/site";
import { faqs, services } from "@/content/services";
import "./globals.css";

const TITLE = "Software, App & Web Development Dubai | Duotek Software";
const DESCRIPTION =
  "Duotek Software builds custom software, iOS & Android apps, websites and online stores for businesses in Dubai and across the UAE. Part of Duotek Group.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: site.url },
  robots: { index: true, follow: true },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: site.url,
    siteName: site.name,
    locale: "en_AE",
    type: "website",
    images: [
      {
        url: site.ogImage,
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Duotek Software: We build the software your company runs on. Software, mobile app and website development in Dubai.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [site.ogImage],
  },
  icons: { icon: "/favicon.ico", apple: "/icons/apple-touch-icon.png" },
};

const serviceCatalogEntries = services.map((service) => ({
  name: service.title,
  description: service.description,
}));

const serviceNodes = serviceCatalogEntries.map((entry) => ({
  "@type": "Service",
  "@id": `${site.url}#service-${entry.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`,
  name: entry.name,
  serviceType: entry.name,
  provider: { "@id": `${site.url}#organization` },
  areaServed: [
    { "@type": "City", name: "Dubai" },
    { "@type": "Country", name: "United Arab Emirates" },
  ],
  description: entry.description,
}));

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}#organization`,
      name: site.name,
      legalName: site.legalName,
      url: site.url,
      logo: {
        "@type": "ImageObject",
        url: `${site.url}icons/duotek-mark.png`,
      },
      image: site.ogImage,
      description:
        "Software division of Duotek Group in Dubai, UAE. Designs and builds custom software, iOS and Android apps, websites and e-commerce stores for businesses across the UAE.",
      email: site.email,
      telephone: site.phone,
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "sales",
          email: site.email,
          telephone: site.phoneTel,
          areaServed: "AE",
          availableLanguage: ["en"],
        },
      ],
      parentOrganization: { "@id": `${site.parentUrl}#organization` },
      sameAs: [site.instagram, site.facebook],
      hasOfferCatalog: { "@id": `${site.url}#offer-catalog` },
    },
    {
      "@type": "Organization",
      "@id": `${site.parentUrl}#organization`,
      name: site.parent,
      legalName: site.legalName,
      url: site.parentUrl,
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}#website`,
      url: site.url,
      name: site.name,
      publisher: { "@id": `${site.url}#organization` },
      inLanguage: "en",
    },
    {
      "@type": "WebPage",
      "@id": `${site.url}#webpage`,
      url: site.url,
      name: TITLE,
      description: DESCRIPTION,
      isPartOf: { "@id": `${site.url}#website` },
      about: { "@id": `${site.url}#organization` },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: site.ogImage,
      },
      inLanguage: "en",
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${site.url}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Duotek Software",
          item: site.url,
        },
      ],
    },
    {
      "@type": "OfferCatalog",
      "@id": `${site.url}#offer-catalog`,
      name: "Duotek Software Services",
      itemListElement: serviceNodes.map((node, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": "Offer",
          itemOffered: { "@id": node["@id"] },
        },
      })),
    },
    ...serviceNodes,
    {
      "@type": "FAQPage",
      "@id": `${site.url}#faq`,
      mainEntity: faqs.map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: {
          "@type": "Answer",
          text: answer,
        },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <SiteHeader />
      <main>
        <FilmHero />
        <WorkSection />
        <ServicesSection />
        <AboutSection />
        <FaqSection />
        <EnquirySection />
      </main>
      <FooterSection />
      <FloatingWhatsApp />
      <ConsentBanner />
      <MotionLayer />
    </>
  );
}
