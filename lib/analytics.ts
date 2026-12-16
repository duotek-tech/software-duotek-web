import { site } from "@/config/site";

type EventName =
  | "page_view"
  | "start_project_click"
  | "service_select"
  | "portfolio_view"
  | "form_start"
  | "generate_lead"
  | "whatsapp_click"
  | "phone_click"
  | "email_click"
  | "parent_website_click";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __duotekAnalyticsLoaded?: boolean;
  }
}

function enabled() {
  if (
    typeof window === "undefined" ||
    window.location.hostname !== "software.duotek.ae" ||
    navigator.webdriver
  ) {
    return false;
  }
  try {
    return localStorage.getItem("duotek-analytics-consent") === "accepted";
  } catch {
    return false;
  }
}

export function track(name: EventName, params: Record<string, string> = {}) {
  if (enabled() && window.gtag) {
    window.gtag("event", name, {
      ...params,
      business_division: "software",
      page_hostname: window.location.hostname,
    });
  }
}

export function loadAnalytics() {
  if (!enabled() || window.__duotekAnalyticsLoaded) return;
  window.__duotekAnalyticsLoaded = true;

  window.dataLayer = window.dataLayer || [];
  // gtag.js ignores Array tuples pushed via (...args); must push native Arguments objects
  if (!window.gtag) {
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer?.push(arguments);
    };
  }

  window.gtag("js", new Date());
  window.gtag("config", site.analyticsId, { send_page_view: false });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${site.analyticsId}`;
  document.head.appendChild(script);

  window.gtag("event", "page_view", {
    page_title: document.title,
    page_location: window.location.href,
    page_path: window.location.pathname,
    page_hostname: window.location.hostname,
    business_division: "software",
  });
}
