import { ArrowUpRight } from "lucide-react";
import { projects, type ProjectAction } from "@/content/projects";

function AppleIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <path
        fill="currentColor"
        d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43Zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45Z"
      />
    </svg>
  );
}

function PlayStoreIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <path fill="#4285F4" d="M3.609 1.814 13.792 12 3.61 22.186a1.99 1.99 0 0 1-.61-1.446V3.26c0-.558.234-1.062.609-1.446Z" />
      <path fill="#FBBC05" d="M17.203 15.411 13.792 12l3.411-3.411 3.854 2.203c1.096.626 1.096 1.79 0 2.416l-3.854 2.203Z" />
      <path fill="#EA4335" d="M17.203 15.411 13.792 12 3.61 22.186c.449.455 1.158.54 1.912.109l11.681-6.684Z" />
      <path fill="#34A853" d="M17.203 8.589 5.522 1.905c-.754-.431-1.463-.346-1.912.109L13.792 12l3.411-3.411Z" />
    </svg>
  );
}

function ActionLink({ action }: { action: ProjectAction }) {
  return (
    <a className="btn btn-ghost" href={action.href} target="_blank" rel="noopener noreferrer" aria-label={action.ariaLabel}>
      {action.kind === "app-store" && <AppleIcon />}
      {action.kind === "google-play" && <PlayStoreIcon />}
      <span>{action.label}</span>
      {action.kind === "website" && <ArrowUpRight size={17} aria-hidden="true" />}
    </a>
  );
}

export function WorkSection() {
  return (
    <section className="work section" id="work" aria-labelledby="work-heading">
      <div className="container">
        <header className="section-head" data-reveal>
          <h2 id="work-heading">Mobile apps and websites, built for the real world.</h2>
          <p>A corporate website delivered by Duotek, and two healthcare apps built by our software engineer.</p>
        </header>

        <div className="work-stack">
          {projects.map((project) => (
            <article
              key={project.id}
              className={`work-card is-${project.id}`}
              data-project-name={project.name}
              aria-labelledby={`work-title-${project.id}`}
            >
              <div className="work-card-inner">
                <div className="work-copy">
                  <p className="work-category">{project.category}</p>
                  <h3 id={`work-title-${project.id}`}>{project.name}</h3>
                  <p className="work-description">{project.description}</p>
                  <div className="work-actions">
                    {project.actions.map((action) => (
                      <ActionLink key={action.kind} action={action} />
                    ))}
                  </div>
                  <p className="work-attribution">{project.attribution}</p>
                </div>
                <figure className="work-media">
                  <img
                    src={project.imageMobile}
                    width={project.mobileWidth}
                    height={project.mobileHeight}
                    alt={project.alt}
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
