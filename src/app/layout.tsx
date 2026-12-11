import type { Metadata, Viewport } from "next";
import { Sora } from "next/font/google";
import { contact, site } from "@/content/site";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Yatalabs — Websites, Web Apps & Digital Solutions",
    template: "%s · Yatalabs",
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "software house",
    "website development",
    "web application development",
    "UI/UX design",
    "digital transformation",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: "Yatalabs — Build. Transform. Grow.",
    description: site.description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yatalabs — Build. Transform. Grow.",
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#080808",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  logo: `${site.url}/brand/yatalabs-emblem.svg`,
  description: site.description,
  email: contact.email,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sora.variable} antialiased`} suppressHydrationWarning>
      <head>
        {/* Flags JS so scroll-reveal hidden states never hide content for no-JS visitors */}
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
      </head>
      <body className="min-h-dvh bg-ink text-fg">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
