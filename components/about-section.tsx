import { Fragment } from "react";
import { ArrowUpRight } from "lucide-react";
import { TrackedLink } from "@/components/tracked-link";
import { site } from "@/config/site";
import { aboutCapabilities } from "@/content/services";

const MANIFESTO =
  "Creative thinking. Serious engineering. Duotek connects design, technology and business strategy to build software for companies across the UAE.";

export function AboutSection() {
  return (
    <section className="about section" id="why-duotek" aria-labelledby="about-heading">
      <div className="container">
        <h2 className="sr-only" id="about-heading">
          Why Duotek
        </h2>
        <p className="manifesto" data-manifesto>
          {MANIFESTO.split(" ").map((word, index) => (
            <Fragment key={index}>
              <span>{word}</span>{" "}
            </Fragment>
          ))}
        </p>

        <div className="capabilities">
          {aboutCapabilities.map((item) => (
            <article key={item.key} data-reveal>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>

        <div className="group-note" data-reveal>
          <p>
            <strong>The software division of Duotek Group.</strong> Based in Dubai, we combine focused digital design and
            software engineering with the experience of an established UAE technology group.
          </p>
          <TrackedLink
            className="btn btn-ghost"
            href={site.parentUrl}
            target="_blank"
            rel="noopener noreferrer"
            event="parent_website_click"
            location="about"
          >
            <span>Discover Duotek Group</span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </TrackedLink>
        </div>
      </div>
    </section>
  );
}
