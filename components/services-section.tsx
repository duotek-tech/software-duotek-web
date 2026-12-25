"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/content/services";
import { track } from "@/lib/analytics";

type ServiceTitle = (typeof services)[number]["title"];

interface ServiceView {
  title: ServiceTitle;
  /** File name under /public/services, without size suffix or extension. */
  image: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  /** Matching option in the enquiry form, when its label differs from the service title. */
  enquiryOption?: string;
}

/** Display order leads with software and apps; catalogue order in content/services.ts is unchanged. */
const VIEWS: readonly ServiceView[] = [
  {
    title: "Custom Software Development",
    image: "service-04-webapps",
    width: 1448,
    height: 1086,
    alt: "WorkSpace custom web application dashboard and workflow automation mobile view",
    caption: "Concept design: web application dashboard",
    enquiryOption: "Custom Software / Web Applications",
  },
  {
    title: "Mobile App Development",
    image: "service-07-mobile",
    width: 1140,
    height: 941,
    alt: "Three smartphones showing a home healthcare app with services, home and booking screens",
    caption: "Dr. Plus app, built by our software engineer",
    enquiryOption: "Mobile Application Development",
  },
  {
    title: "Business & Corporate Websites",
    image: "service-02-corporate",
    width: 1448,
    height: 1086,
    alt: "Emirates Holdings corporate website concept displayed across desktop and mobile screens",
    caption: "Concept design: corporate website",
  },
  {
    title: "Website Design & Development",
    image: "service-01-website",
    width: 1448,
    height: 1086,
    alt: "Desktop browser and mobile adaptation for The Alcove coastal residences website design and development showcase",
    caption: "Concept design: property website",
  },
  {
    title: "E-commerce Development",
    image: "service-03-ecommerce",
    width: 1448,
    height: 1086,
    alt: "The Alcove Store e-commerce storefront and mobile product purchasing experience",
    caption: "Concept design: online store",
  },
  {
    title: "Website Redesign",
    image: "service-05-redesign",
    width: 1448,
    height: 1086,
    alt: "Before and after website redesign transformation across desktop and mobile",
    caption: "Concept design: website redesign, before and after",
  },
  {
    title: "Website Maintenance & Support",
    image: "service-06-maintenance",
    width: 1448,
    height: 1086,
    alt: "Website maintenance, uptime monitoring and support console across desktop and mobile",
    caption: "Concept design: website monitoring console",
  },
];

export function ServicesSection() {
  const [open, setOpen] = useState(0);

  const select = (index: number) => {
    if (index === open) return;
    setOpen(index);
    track("service_select", { service_type: VIEWS[index].title });
  };

  const discuss = (view: ServiceView) => {
    window.dispatchEvent(new CustomEvent("duotek:select-service", { detail: view.enquiryOption ?? view.title }));
    track("start_project_click", { cta_location: "service", service_type: view.title });
  };

  return (
    <section className="services section" id="services" aria-labelledby="services-heading">
      <div className="container">
        <header className="section-head" data-reveal>
          <h2 id="services-heading">Software, app and web development services</h2>
          <p>For businesses in Dubai and across the UAE. If your project sits between two services, tell us and we will scope it with you.</p>
        </header>

        <div className="services-list" data-reveal>
          {VIEWS.map((view, index) => {
            const service = services.find(({ title }) => title === view.title);
            if (!service) return null;
            const isOpen = index === open;
            const id = `service-${index + 1}`;

            return (
              <article key={view.title} className={`service${isOpen ? " is-open" : ""}`}>
                <h3>
                  <button
                    type="button"
                    id={`${id}-title`}
                    aria-expanded={isOpen}
                    aria-controls={`${id}-panel`}
                    onClick={() => select(index)}
                  >
                    {view.title}
                  </button>
                </h3>
                <div className="service-panel" id={`${id}-panel`} role="region" aria-labelledby={`${id}-title`} inert={!isOpen}>
                  <div className="service-body">
                    <div className="service-copy">
                      <p>{service.description}</p>
                      <ul>
                        {service.scope.split(" · ").map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                      <a className="btn btn-light" href="#enquiry" onClick={() => discuss(view)}>
                        <span>Discuss this service</span>
                        <ArrowUpRight size={17} aria-hidden="true" />
                      </a>
                    </div>
                    <figure className="service-media">
                      <img
                        src={`/services/${view.image}.webp`}
                        srcSet={`/services/${view.image}-768.webp 768w, /services/${view.image}.webp ${view.width}w`}
                        sizes="(max-width: 899px) 92vw, 46vw"
                        width={view.width}
                        height={view.height}
                        alt={view.alt}
                        loading="lazy"
                        decoding="async"
                      />
                      <figcaption>{view.caption}</figcaption>
                    </figure>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
