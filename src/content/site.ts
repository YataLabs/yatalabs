/**
 * Site content. All copy, navigation and placeholder data lives here so
 * sections stay presentational and content can later move to a CMS.
 */

export const site = {
  name: "Yatalabs",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://yatalabs.com",
  description:
    "Yatalabs is a software house that designs and builds websites, custom web applications and digital solutions that help businesses move forward.",
  tagline: "Digital solutions, lasting impact",
} as const;

/**
 * Contact details. `cc` is copied on every email the site opens.
 * Social entries with an empty `href` render as "coming soon" (no dead links).
 */
export const contact = {
  email: "noreply.yatalabs@gmail.com",
  cc: "drealexander.dev@gmail.com",
  phone: "+62 878 7819 7989",
  // Digits only, international format, for wa.me links
  whatsapp: "6287878197989",
  location: "Remote-first · Worldwide",
  socials: [
    { label: "LinkedIn", href: "" },
    { label: "Instagram", href: "" },
    { label: "GitHub", href: "" },
    { label: "Dribbble", href: "" },
  ],
} as const;

export const nav = [
  { label: "Home", href: "#top" },
  { label: "Services", href: "#services" },
  { label: "Our work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export type ServiceIcon = "code" | "design" | "systems";

export const services: {
  n: string;
  title: string;
  body: string;
  icon: ServiceIcon;
  points: string[];
}[] = [
  {
    n: "01",
    title: "Website development",
    body: "High-performance, responsive websites designed to strengthen your digital presence and support business objectives.",
    icon: "code",
    points: ["Marketing & company sites", "CMS integration", "Performance & SEO"],
  },
  {
    n: "02",
    title: "UI/UX Design",
    body: "Intuitive and thoughtful digital experiences that make complex interactions simple.",
    icon: "design",
    points: ["Product & interface design", "Design systems", "Prototyping"],
  },
  {
    n: "03",
    title: "Custom digital solutions",
    body: "Tailored web applications and digital systems built around your business requirements.",
    icon: "systems",
    points: ["Web applications", "Dashboards & portals", "Integrations & automation"],
  },
];

/** Selected work. Images live in /public/work. */
export const projects: {
  name: string;
  industry: string;
  services: string[];
  description: string;
  image: { src: string; alt: string; width: number; height: number };
  /** CSS object-position for the crop, default "top" */
  focus?: string;
  /** Public live site, when there is one */
  href?: string;
  /** Grid footprint on desktop */
  layout: "wide" | "narrow" | "half";
}[] = [
  {
    name: "YataPOS",
    industry: "Our product · Retail",
    services: ["Mobile app", "Barcode scanning", "Payments"],
    description:
      "A point of sale app with a product catalog, barcode scanning, a cart, and cash, card and e-wallet payments.",
    image: { src: "/work/yatapos.webp", alt: "YataPOS cashier screen on a tablet at a shop counter, next to a barcode scanner and receipt printer", width: 1608, height: 978 },
    layout: "wide",
  },
  {
    name: "Chrono Laboratory",
    industry: "Laboratory · Rotterdam",
    services: ["Company website", "Certificate verification"],
    description:
      "A website for an independent analytical lab, with services and prices, sample submission, certificate verification by sample ID, and Telegram support.",
    image: { src: "/work/chrono-laboratory.webp", alt: "Chrono Laboratory homepage with the headline Know exactly what is in the vial and a certificate verification form", width: 1800, height: 975 },
    focus: "left top",
    layout: "narrow",
  },
  {
    name: "Desa Pagedangan",
    industry: "Village government · Tangerang",
    services: ["Website", "Product catalogue", "Next.js"],
    description:
      "A village website that helps local small businesses show and sell their products, alongside village services, facilities and news.",
    image: { src: "/work/desa-pagedangan.webp", alt: "Desa Pagedangan village portal homepage with a welcome banner and service cards", width: 1800, height: 912 },
    href: "https://desa-pagedangan.vercel.app/",
    layout: "half",
  },
  {
    name: "ITSEC Cybersecurity Summit 2024",
    industry: "Cybersecurity event · Jakarta",
    services: ["Landing page", "Event registration"],
    description:
      "The landing page for a cybersecurity summit in Jakarta, with the agenda, sponsors, a countdown and attendee registration.",
    image: { src: "/work/itsec-summit.webp", alt: "ITSEC Cybersecurity Summit 2024 landing page with event dates and a countdown timer", width: 1800, height: 908 },
    layout: "half",
  },
];

export const principles = [
  {
    title: "Business-first thinking",
    body: "We start with your goals, constraints and customers, then decide what to build.",
  },
  {
    title: "Purposeful design",
    body: "Every screen and interaction exists to make something clearer or easier.",
  },
  {
    title: "Reliable engineering",
    body: "Typed, tested, documented code that your team can maintain with confidence.",
  },
  {
    title: "Scalable solutions",
    body: "Architecture chosen to grow with traffic, features and your organisation.",
  },
  {
    title: "Long-term collaboration",
    body: "We stay after launch to support, measure and keep improving what we built.",
  },
] as const;

export const steps = [
  {
    n: "01",
    title: "Discover",
    body: "Understand the business, its challenges, and its objectives.",
  },
  {
    n: "02",
    title: "Design",
    body: "Develop the strategy, structure, and user experience.",
  },
  {
    n: "03",
    title: "Develop",
    body: "Build and implement the digital solution.",
  },
  {
    n: "04",
    title: "Deliver",
    body: "Launch, optimize, and support the solution.",
  },
] as const;

export const projectTypes = [
  "Website",
  "Web application",
  "UI/UX design",
  "Digital transformation",
  "Other / not sure yet",
] as const;

/** Prefilled links. `text` is URL-encoded here so callers pass plain strings. */
export const mailtoHref = (subject?: string, body?: string) => {
  const q = new URLSearchParams();
  if (contact.cc) q.set("cc", contact.cc);
  if (subject) q.set("subject", subject);
  if (body) q.set("body", body);
  // mailto needs %20, not "+", for spaces
  const qs = q.toString().replace(/\+/g, "%20");
  return `mailto:${contact.email}${qs ? `?${qs}` : ""}`;
};

export const whatsappHref = (text?: string) =>
  `https://wa.me/${contact.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

/** Clients shown as plain names, cleared for naming. `note` renders as a small tag. */
export const clients: { name: string; note?: string }[] = [
  { name: "ITSEC" },
  { name: "Infracom Technology" },
  { name: "Global Deal" },
  { name: "Techtonix Studio" },
  { name: "Desa Pagedangan", note: "Government · Banten" },
  { name: "Banking client", note: "Under NDA" },
];
