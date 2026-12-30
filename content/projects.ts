export type ProjectAttribution = "Duotek Project" | "Built by our software engineer";

export type ProjectLayout = "featured" | "pair";

export interface ProjectAction {
  kind: "website" | "app-store" | "google-play";
  label: string;
  ariaLabel: string;
  href: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  name: string;
  category: string;
  description: string;
  attribution: ProjectAttribution;
  layout: ProjectLayout;
  image: string;
  imageMedium: string;
  imageMobile: string;
  width: number;
  height: number;
  mobileWidth: number;
  mobileHeight: number;
  alt: string;
  actions: readonly ProjectAction[];
}

export const projects: readonly ProjectItem[] = [
  {
    id: "finovision",
    number: "01",
    name: "FinoVision",
    category: "Corporate Website Development",
    description:
      "A financial services website featuring responsive business information, service discovery and an interactive panel that illustrates UAE corporate tax and VAT.",
    attribution: "Duotek Project",
    layout: "featured",
    image: "/projects/finovision.webp",
    imageMedium: "/projects/finovision-960.webp",
    imageMobile: "/projects/finovision-mobile.webp",
    width: 1870,
    height: 841,
    mobileWidth: 900,
    mobileHeight: 664,
    alt: "FinoVision corporate financial services website with its interactive UAE tax and VAT panel, displayed across desktop and mobile",
    actions: [
      {
        kind: "website",
        label: "Visit Website",
        ariaLabel: "Visit FinoVision website (opens in a new tab)",
        href: "https://www.finovision.net/",
      },
    ],
  },
  {
    id: "dr-plus-home-healthcare",
    number: "02",
    name: "Dr. Plus Home Healthcare",
    category: "Mobile Application Development",
    description:
      "A patient-facing healthcare application providing access to home healthcare services, service discovery and booking functionality.",
    attribution: "Built by our software engineer",
    layout: "pair",
    image: "/projects/drplus-healthcare.webp",
    imageMedium: "/projects/drplus-healthcare-960.webp",
    imageMobile: "/projects/drplus-healthcare-mobile.webp",
    width: 1672,
    height: 941,
    mobileWidth: 900,
    mobileHeight: 738,
    alt: "Dr. Plus Home Healthcare patient mobile application showing home healthcare services and booking screens across three smartphones",
    actions: [
      {
        kind: "app-store",
        label: "App Store",
        ariaLabel: "Download Dr. Plus Home Healthcare on the Apple App Store (opens in a new tab)",
        href: "https://apps.apple.com/in/app/dr-plus-home-healthcare/id6757393421",
      },
      {
        kind: "google-play",
        label: "Google Play",
        ariaLabel: "Get Dr. Plus Home Healthcare on Google Play (opens in a new tab)",
        href: "https://play.google.com/store/apps/details?id=com.drplus.homecare.user",
      },
    ],
  },
  {
    id: "dr-plus-team",
    number: "03",
    name: "Dr Plus Team",
    category: "Workforce Management & HRMS App",
    description:
      "A healthcare workforce management application supporting attendance, shift scheduling, leave requests and payslip access.",
    attribution: "Built by our software engineer",
    layout: "pair",
    image: "/projects/drplus-team.webp",
    imageMedium: "/projects/drplus-team-960.webp",
    imageMobile: "/projects/drplus-team-mobile.webp",
    width: 1585,
    height: 992,
    mobileWidth: 900,
    mobileHeight: 784,
    alt: "Dr Plus Team workforce management and HRMS application showing attendance, shift scheduling and staff profile screens",
    actions: [
      {
        kind: "app-store",
        label: "App Store",
        ariaLabel: "Download Dr Plus Team on the Apple App Store (opens in a new tab)",
        href: "https://apps.apple.com/in/app/dr-plus-team/id6827041110",
      },
      {
        kind: "google-play",
        label: "Google Play",
        ariaLabel: "Get Dr Plus Team on Google Play (opens in a new tab)",
        href: "https://play.google.com/store/apps/details?id=com.drplus.staff",
      },
    ],
  },
] as const;
