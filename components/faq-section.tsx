"use client";

import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { faqs } from "@/content/services";
import { whatsappUrl } from "@/config/site";
import { track } from "@/lib/analytics";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleToggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = faqs.length;
    let targetIndex: number | null = null;

    if (e.key === "ArrowDown") {
      targetIndex = (index + 1) % count;
    } else if (e.key === "ArrowUp") {
      targetIndex = (index - 1 + count) % count;
    } else if (e.key === "Home") {
      targetIndex = 0;
    } else if (e.key === "End") {
      targetIndex = count - 1;
    }

    if (targetIndex !== null) {
      e.preventDefault();
      triggerRefs.current[targetIndex]?.focus();
    }
  };

  return (
    <section className="faq-section" id="faq" aria-labelledby="faq-heading">
      <div className="container">
        <header className="faq-header">
          <div className="faq-header-title">
            <span className="eyebrow">05 — GOOD TO KNOW</span>
            <h2 id="faq-heading">
              QUESTIONS.
              <br />
              <em>ANSWERED.</em>
            </h2>
          </div>
          <p className="faq-header-sub">
            Everything you need to know before we start building.
          </p>
        </header>

        <div className="faq-accordion" role="presentation">
          {faqs.map(([question, answer], i) => {
            const isOpen = openIndex === i;
            const num = String(i + 1).padStart(2, "0");
            const triggerId = `faq-trigger-${num}`;
            const panelId = `faq-panel-${num}`;

            return (
              <div
                key={question}
                className={`faq-item${isOpen ? " is-open" : ""}`}
              >
                <h3 className="faq-question-heading">
                  <button
                    ref={(el) => {
                      triggerRefs.current[i] = el;
                    }}
                    type="button"
                    id={triggerId}
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => handleToggle(i)}
                    onKeyDown={(e) => handleKeyDown(e, i)}
                  >
                    <span className="faq-num" aria-hidden="true">
                      {num}
                    </span>
                    <span className="faq-question-text">{question}</span>
                    <span className="faq-toggle-icon" aria-hidden="true">
                      <span className="faq-bar-h" />
                      <span className="faq-bar-v" />
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  className="faq-panel"
                >
                  <div className="faq-panel-inner">
                    <p>{answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="faq-closing">
          <div className="faq-closing-copy">
            <strong>Still have a question?</strong>
            <span>Speak directly with our team.</span>
          </div>
          <div className="faq-closing-actions">
            <a
              className="faq-talk-link"
              href="#enquiry"
              onClick={() => track("start_project_click", { cta_location: "faq" })}
            >
              <span>Let&apos;s talk</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a
              className="faq-wa-link"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("whatsapp_click", { cta_location: "faq" })}
            >
              <span>WhatsApp</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
