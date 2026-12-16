"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { site, whatsappUrl } from "@/config/site";
import { track } from "@/lib/analytics";

export const ENQUIRY_SERVICE_OPTIONS = [
  "Website Design & Development",
  "Business & Corporate Websites",
  "Mobile Application Development",
  "E-commerce Development",
  "Custom Software / Web Applications",
  "Website Redesign",
  "Maintenance & Support",
  "Something Else",
] as const;

type EnquiryServiceOption = (typeof ENQUIRY_SERVICE_OPTIONS)[number];

const SERVICE_EVENT_MAP: Record<string, EnquiryServiceOption> = {
  "Website Design & Development": "Website Design & Development",
  "Business & Corporate Websites": "Business & Corporate Websites",
  "Mobile Application Development": "Mobile Application Development",
  "E-commerce Development": "E-commerce Development",
  "Custom Web Applications": "Custom Software / Web Applications",
  "Custom Software / Web Applications": "Custom Software / Web Applications",
  "Website Redesign": "Website Redesign",
  "Website Maintenance & Support": "Maintenance & Support",
  "Maintenance & Support": "Maintenance & Support",
  "Something Else": "Something Else",
};

interface FieldErrors {
  name?: string;
  email?: string;
  phone?: string;
  requirements?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_ALLOWED_PATTERN = /^[+\d\s()-]{7,24}$/;

export function EnquirySection() {
  const [selectedServices, setSelectedServices] = useState<EnquiryServiceOption[]>([]);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [requirements, setRequirements] = useState("");
  const [botcheck, setBotcheck] = useState("");

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submitError, setSubmitError] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const startedRef = useRef(false);
  const submittingRef = useRef(false);

  // Idempotently add service from Services showcase CTAs while preserving all user inputs
  useEffect(() => {
    const handleSelectService = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail;
      const mapped = SERVICE_EVENT_MAP[detail];
      if (!mapped) return;

      setSelectedServices((prev) => (prev.includes(mapped) ? prev : [...prev, mapped]));
    };

    window.addEventListener("duotek:select-service", handleSelectService);
    return () => window.removeEventListener("duotek:select-service", handleSelectService);
  }, []);

  const toggleService = (option: EnquiryServiceOption) => {
    markFormStarted();
    setSelectedServices((prev) =>
      prev.includes(option) ? prev.filter((item) => item !== option) : [...prev, option]
    );
  };

  const markFormStarted = () => {
    if (!startedRef.current) {
      startedRef.current = true;
      track("form_start", { form_type: "software_project_enquiry" });
    }
  };

  const validateFields = (): FieldErrors => {
    const next: FieldErrors = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();
    const trimmedReq = requirements.trim();

    if (!trimmedName) {
      next.name = "Please enter your full name.";
    }

    if (!trimmedEmail) {
      next.email = "Please enter your email address.";
    } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
      next.email = "Please enter a valid email address (for example name@company.ae).";
    }

    if (trimmedPhone) {
      const digitCount = trimmedPhone.replace(/\D/g, "").length;
      if (!PHONE_ALLOWED_PATTERN.test(trimmedPhone) || digitCount < 7 || digitCount > 16) {
        next.phone = "Please enter a valid international phone number (at least 7 digits).";
      }
    }

    if (!trimmedReq) {
      next.requirements = "Please tell us a little about your project or requirements.";
    }

    return next;
  };

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submittingRef.current) return;

    const errors = validateFields();
    setFieldErrors(errors);
    setSubmitError("");

    if (Object.keys(errors).length > 0) {
      const firstKey = Object.keys(errors)[0];
      document.getElementById(`enquiry-${firstKey}`)?.focus();
      return;
    }

    if (botcheck.trim()) {
      return;
    }

    submittingRef.current = true;
    setStatus("sending");

    try {
      const servicesLabel =
        selectedServices.length > 0 ? selectedServices.join(", ") : "Not specified";

      const payload = new FormData();
      payload.set("access_key", site.web3formsKey);
      payload.set("subject", "Duotek Software — Project Enquiry");
      payload.set("from_name", "Duotek Software Website");
      payload.set("business_division", "Duotek Software — Digital Engineering");
      payload.set("botcheck", botcheck);
      payload.set("service", servicesLabel);
      payload.set("name", name.trim());
      payload.set("company", company.trim() || "Not provided");
      payload.set("email", email.trim());
      payload.set("phone", phone.trim() || "Not provided");
      payload.set("requirements", requirements.trim());

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: payload,
        headers: { Accept: "application/json" },
      });

      const result = (await response.json()) as { success?: boolean; message?: string };

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "We could not send your enquiry right now. Please try again or contact us directly."
        );
      }

      track("generate_lead", {
        service_type: servicesLabel,
        form_type: "software_project_enquiry",
      });

      setStatus("success");
      setSelectedServices([]);
      setName("");
      setCompany("");
      setEmail("");
      setPhone("");
      setRequirements("");
      setFieldErrors({});
      setSubmitError("");
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Your enquiry could not be sent. Please review your details and try again."
      );
      setStatus("error");
    } finally {
      submittingRef.current = false;
    }
  }

  return (
    <section className="enquiry-section" id="enquiry" aria-labelledby="enquiry-heading">
      <div className="container">
        <header className="enquiry-header">
          <span className="eyebrow">06 — START SOMETHING GREAT</span>
          <h2 id="enquiry-heading">
            LET&apos;S BUILD
            <br />
            <em>WHAT&apos;S NEXT.</em>
          </h2>
          <p className="enquiry-sub">
            Have an idea, a challenge or something bigger in mind? Tell us about it—whether it&apos;s a website,
            mobile application, e-commerce storefront or custom business software.
          </p>
        </header>

        {status === "success" ? (
          <div className="enquiry-success-state" role="status">
            <div className="enquiry-success-badge" aria-hidden="true">
              <Check size={20} />
            </div>
            <h3>Thank you. Your enquiry is on its way.</h3>
            <p>
              Our Dubai engineering team has received your project details and will follow up shortly.
            </p>
            <button
              type="button"
              className="enquiry-reset-btn"
              onClick={() => {
                startedRef.current = false;
                submittingRef.current = false;
                setStatus("idle");
              }}
            >
              Send another enquiry
            </button>
          </div>
        ) : (
          <form
            className="enquiry-conversational-form"
            onSubmit={handleSubmit}
            onFocusCapture={markFormStarted}
            noValidate
          >
            <input type="hidden" name="access_key" value={site.web3formsKey} />
            <input type="hidden" name="subject" value="Duotek Software — Project Enquiry" />
            <input type="hidden" name="from_name" value="Duotek Software Website" />
            <input type="hidden" name="business_division" value="Duotek Software — Digital Engineering" />
            <input
              type="hidden"
              name="service"
              value={selectedServices.length > 0 ? selectedServices.join(", ") : "Not specified"}
            />
            <input
              type="checkbox"
              name="botcheck"
              checked={Boolean(botcheck)}
              onChange={(e) => setBotcheck(e.target.checked ? "1" : "")}
              className="honeypot"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />

            {/* Group A — Multi-select service chips (optional, zero preselected) */}
            <div className="enquiry-group">
              <span className="enquiry-group-label" id="enquiry-services-label">
                I&apos;m interested in… <small>(optional · select one or more)</small>
              </span>
              <div
                className="enquiry-chips"
                role="group"
                aria-labelledby="enquiry-services-label"
              >
                {ENQUIRY_SERVICE_OPTIONS.map((option) => {
                  const active = selectedServices.includes(option);
                  return (
                    <button
                      key={option}
                      type="button"
                      className={`enquiry-chip${active ? " is-selected" : ""}`}
                      aria-pressed={active}
                      onClick={() => toggleService(option)}
                    >
                      <span>{option}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Group C — Contact information */}
            <div className="enquiry-fields-grid">
              <div className="enquiry-field">
                <label htmlFor="enquiry-name">
                  Full name <span className="req-mark" aria-hidden="true">*</span>
                </label>
                <input
                  id="enquiry-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="Your full name"
                  value={name}
                  aria-invalid={Boolean(fieldErrors.name)}
                  aria-describedby={fieldErrors.name ? "enquiry-name-error" : undefined}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (fieldErrors.name) setFieldErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                />
                {fieldErrors.name && (
                  <p id="enquiry-name-error" className="field-error" role="alert">
                    {fieldErrors.name}
                  </p>
                )}
              </div>

              <div className="enquiry-field">
                <label htmlFor="enquiry-company">
                  Company name <small>(optional)</small>
                </label>
                <input
                  id="enquiry-company"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  placeholder="Company or brand"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                />
              </div>

              <div className="enquiry-field">
                <label htmlFor="enquiry-email">
                  Email address <span className="req-mark" aria-hidden="true">*</span>
                </label>
                <input
                  id="enquiry-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="name@company.ae"
                  value={email}
                  aria-invalid={Boolean(fieldErrors.email)}
                  aria-describedby={fieldErrors.email ? "enquiry-email-error" : undefined}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (fieldErrors.email) setFieldErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                />
                {fieldErrors.email && (
                  <p id="enquiry-email-error" className="field-error" role="alert">
                    {fieldErrors.email}
                  </p>
                )}
              </div>

              <div className="enquiry-field">
                <label htmlFor="enquiry-phone">
                  Phone number <small>(optional)</small>
                </label>
                <input
                  id="enquiry-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+971 50 000 0000"
                  value={phone}
                  aria-invalid={Boolean(fieldErrors.phone)}
                  aria-describedby={fieldErrors.phone ? "enquiry-phone-error" : undefined}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (fieldErrors.phone) setFieldErrors((prev) => ({ ...prev, phone: undefined }));
                  }}
                />
                {fieldErrors.phone && (
                  <p id="enquiry-phone-error" className="field-error" role="alert">
                    {fieldErrors.phone}
                  </p>
                )}
              </div>
            </div>

            {/* Group D — Project requirements */}
            <div className="enquiry-field enquiry-field-full">
              <label htmlFor="enquiry-requirements">
                Tell us about your project. <span className="req-mark" aria-hidden="true">*</span>
              </label>
              <textarea
                id="enquiry-requirements"
                name="requirements"
                rows={4}
                required
                placeholder="Tell us about your idea, business goals, challenges or the features you have in mind."
                value={requirements}
                aria-invalid={Boolean(fieldErrors.requirements)}
                aria-describedby={fieldErrors.requirements ? "enquiry-requirements-error" : undefined}
                onChange={(e) => {
                  setRequirements(e.target.value);
                  if (fieldErrors.requirements) {
                    setFieldErrors((prev) => ({ ...prev, requirements: undefined }));
                  }
                }}
              />
              {fieldErrors.requirements && (
                <p id="enquiry-requirements-error" className="field-error" role="alert">
                  {fieldErrors.requirements}
                </p>
              )}
            </div>

            {status === "error" && submitError && (
              <div className="enquiry-submit-error" role="alert">
                {submitError}
              </div>
            )}

            <div className="enquiry-submit-row">
              <p className="enquiry-privacy-note">
                By submitting, you agree to our{" "}
                <a href="/privacy/">Privacy Policy</a>.
              </p>

              <button
                className="enquiry-submit-btn"
                type="submit"
                disabled={status === "sending"}
              >
                <span>{status === "sending" ? "Sending…" : "Let's get started"}</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </button>
            </div>

            <div className="enquiry-live-status" aria-live="polite">
              {status === "sending" && "Sending your enquiry…"}
            </div>
          </form>
        )}

        {/* Integrated alternative contact bar */}
        <div className="enquiry-direct-row">
          <div className="enquiry-direct-copy">
            <strong>Prefer a conversation?</strong>
            <span>Connect directly with our Dubai team.</span>
          </div>
          <div className="enquiry-direct-links">
            <a
              className="enquiry-direct-link is-wa"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("whatsapp_click", { cta_location: "enquiry" })}
            >
              <span>WhatsApp</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a
              className="enquiry-direct-link"
              href={`mailto:${site.email}`}
              onClick={() => track("email_click", { cta_location: "enquiry" })}
            >
              <span>{site.email}</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
