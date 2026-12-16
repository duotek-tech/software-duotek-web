import type { Metadata } from "next";
import { ConsentBanner, Enquiry, FAQ, FloatingWhatsApp, Footer, Header, Why, Work } from "@/components/site-interactions";
import { Hero, Process, Services } from "@/components/creative-experience";
import { site } from "@/config/site";
import { faqs, services } from "@/content/services";
import "./globals.css";

export const metadata: Metadata = {
  title: "Websites, Mobile Apps & Software Dubai | Duotek Software",
  description:
    "Duotek Software engineers custom websites, iOS & Android mobile apps, e-commerce stores and business software in Dubai and the UAE—part of Duotek Group.",
  alternates: { canonical: site.url },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Websites, Mobile Apps & Software Dubai | Duotek Software",
    description:
      "Websites, iOS & Android mobile apps, e-commerce stores and custom business software engineered in Dubai, UAE by Duotek Software.",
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
        alt: "Duotek Software — BUILD DIFFERENT. Websites, Mobile Apps and Custom Software in Dubai.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Websites, Mobile Apps & Software Dubai | Duotek Software",
    description:
      "Websites, mobile apps, e-commerce stores and custom business software engineered in Dubai, UAE by Duotek Software.",
    images: [site.ogImage],
  },
  icons: { icon: "/favicon.ico", apple: "/icons/apple-touch-icon.png" },
};

const serviceCatalogEntries = [
  ...services.map((service) => ({
    name: service.title,
    description: service.description,
  })),
  {
    name: "Mobile Application Development",
    description:
      "Native and cross-platform iOS and Android mobile applications tailored to customer booking experiences and enterprise workforce workflows.",
  },
  {
    name: "Custom Software Development & API Integrations",
    description:
      "Bespoke business software, browser-based operational platforms, customer portals and API integrations with payment gateways, CRMs and ERPs.",
  },
] as const;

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
        "Digital product and software engineering division of Duotek Group in Dubai, UAE, designing and engineering websites, mobile applications, e-commerce storefronts and custom business software.",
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
      name: "Websites, Mobile Apps & Software Dubai | Duotek Software",
      description:
        "Duotek Software engineers custom websites, iOS & Android mobile apps, e-commerce stores and business software in Dubai and the UAE—part of Duotek Group.",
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
 return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structuredData)}}/><Header/><main><Hero/><Services/><Process/><Work/><Why/><FAQ/><Enquiry/></main><Footer/><FloatingWhatsApp/><ConsentBanner/></>;
}
