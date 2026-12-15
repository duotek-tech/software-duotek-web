import type { Metadata } from "next";
import { ConsentBanner, Enquiry, FAQ, FloatingWhatsApp, Footer, Header, Why, Work } from "@/components/site-interactions";
import { Hero, Process, Services } from "@/components/creative-experience";
import { site } from "@/config/site";
import { services } from "@/content/services";
import "./globals.css";

export const metadata: Metadata = {
  title: "Website Design & Development Company in Dubai | Duotek Software",
  description: "Duotek Software designs and develops business websites, corporate platforms, e-commerce stores and custom web applications for businesses in Dubai and across the UAE.",
  alternates: { canonical: site.url },
  openGraph: { title: "Website Design & Development Company in Dubai | Duotek Software", description: "Business websites, e-commerce and custom web applications designed and developed in Dubai, UAE.", url: site.url, siteName: site.name, type: "website", images: [{ url: "/images/og-parent.jpg", width: 1200, height: 630, alt: "Duotek Software — Website design and development in Dubai" }] },
  twitter: { card: "summary_large_image", title: "Duotek Software — Website Design & Development in Dubai", description: "Business websites, e-commerce and custom web applications designed and developed in Dubai, UAE.", images: ["/images/og-parent.jpg"] },
  icons: { icon: "/favicon.ico", apple: "/icons/apple-touch-icon.png" },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": `${site.url}#organization`, name: site.name, legalName: site.legalName, url: site.url, email: site.email, telephone: site.phone, parentOrganization: { "@id": `${site.parentUrl}#organization` }, sameAs: [site.instagram, site.facebook] },
    { "@type": "Organization", "@id": `${site.parentUrl}#organization`, name: site.parent, legalName: site.legalName, url: site.parentUrl },
    { "@type": "WebSite", "@id": `${site.url}#website`, url: site.url, name: site.name, publisher: { "@id": `${site.url}#organization` }, inLanguage: "en" },
    ...services.map((service) => ({ "@type": "Service", "@id": `${site.url}#service-${service.title.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"")}`, name: service.title, serviceType: service.title, provider: { "@id": `${site.url}#organization` }, areaServed: [{ "@type": "City", name: "Dubai" }, { "@type": "Country", name: "United Arab Emirates" }], description: service.description }))
  ]
};

export default function Home() {
 return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structuredData)}}/><Header/><main><Hero/><Services/><Process/><Work/><Why/><FAQ/><Enquiry/></main><Footer/><FloatingWhatsApp/><ConsentBanner/></>;
}
