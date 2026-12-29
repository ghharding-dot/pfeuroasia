import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { FloatingHomeButton } from "./components/FloatingHomeButton";
import { EuroAsiaConcierge } from "./components/EuroAsiaConcierge";
import { ImageProtection } from "./components/ImageProtection";
import { ServiceWorkerRegister } from "./components/ServiceWorkerRegister";
import { malaysiaMobile } from "./lib/contact";
import "./globals.css";
import "./premium-buttons.css";
import "./news-ticker.css";
import "./europe-asia-image.css";
import "./horizontal-overflow-fix.css";
import "./homepage-refinement.css";
import "./malaysia-hero-fix.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://www.pfeuroasia.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Luxury Property Marbella & Asia | Property Facilitators EuroAsia",
    template: "%s | Property Facilitators EuroAsia",
  },
  description:
    "Independent luxury property advisers connecting qualified buyers and property owners across Marbella, La Zagaleta, El Madroñal, Malaysia and Asia.",
  applicationName: "Property Facilitators EuroAsia",
  icons: {
    icon: "/images/property-facilitators-euroasia-logo.png",
    apple: "/images/property-facilitators-euroasia-logo.png",
  },
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "EuroAsia",
    statusBarStyle: "black-translucent",
  },
  authors: [{ name: "Property Facilitators EuroAsia", url: siteUrl }],
  creator: "Property Facilitators EuroAsia",
  publisher: "Property Facilitators EuroAsia",
  category: "Real Estate",
  keywords: [
    "Marbella luxury property",
    "La Zagaleta property",
    "El Madroñal villas",
    "Costa del Sol luxury real estate",
    "Spain property for Asian buyers",
    "Malaysia Spain property",
    "Saudi buyers Spain property",
    "international property brokerage",
    "off-market Marbella property",
  ],
  openGraph: {
    type: "website",
    locale: "en_GB",
    alternateLocale: ["zh_CN", "ar_SA", "da_DK"],
    url: siteUrl,
    siteName: "Property Facilitators EuroAsia",
    title: "Luxury Property Marbella & Asia | Property Facilitators EuroAsia",
    description:
      "Independent luxury property representation connecting Southern Spain with qualified buyers, owners and professional networks across Asia and the Middle East.",
    images: [
      {
        url: "/images/hero-villa.webp",
        width: 1200,
        height: 630,
        alt: "Luxury villa represented by Property Facilitators EuroAsia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Property Facilitators EuroAsia",
    description:
      "Independent luxury property representation between Marbella, Southern Spain, the Middle East and Asia.",
    images: ["/images/hero-villa.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["RealEstateAgent", "Organization"],
  "@id": `${siteUrl}/#organization`,
  name: "Property Facilitators EuroAsia",
  url: siteUrl,
  logo: `${siteUrl}/images/pf-gold-symbol.png`,
  image: `${siteUrl}/images/hero-villa.webp`,
  email: "enquiry@pfeuroasia.com",
  description:
    "Independent luxury property advisers connecting Southern Spain, the Middle East and Asia.",
  founder: {
    "@id": `${siteUrl}/about#geoff-harding`,
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    telephone: malaysiaMobile.international,
    email: "enquiry@pfeuroasia.com",
    availableLanguage: ["English", "Danish", "Chinese", "Arabic", "Spanish"],
  },
  knowsAbout: [
    "Luxury property in Marbella and Benahavís",
    "International property acquisition",
    "Private and off-market property representation",
    "Malaysia property and relocation",
    "Labuan company formation and residency coordination",
  ],
  areaServed: [
    { "@type": "Place", name: "Marbella" },
    { "@type": "Place", name: "La Zagaleta" },
    { "@type": "Place", name: "El Madroñal" },
    { "@type": "Country", name: "Spain" },
    { "@type": "Country", name: "Saudi Arabia" },
    { "@type": "Country", name: "Malaysia" },
  ],
};

const founderSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${siteUrl}/about#geoff-harding`,
  name: "Geoff Harding",
  jobTitle: "Founder and International Property Facilitator",
  url: `${siteUrl}/about`,
  image: `${siteUrl}/images/geoff-harding-founder.webp`,
  worksFor: {
    "@id": `${siteUrl}/#organization`,
  },
  knowsAbout: [
    "Luxury property in Marbella and Benahavís",
    "International property acquisition",
    "Cross-border property introductions",
    "Malaysia property and relocation coordination",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  name: "Property Facilitators EuroAsia",
  alternateName: "PF EuroAsia",
  url: siteUrl,
  inLanguage: ["en-GB", "da-DK", "zh-CN", "ar-SA"],
  publisher: {
    "@id": `${siteUrl}/#organization`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-0VQLJGS9M2"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-0VQLJGS9M2');
          `}
        </Script>
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(founderSchema) }}
        />
        {children}
        <div
          aria-label="Website credit"
          style={{ background: "#0d0e0c", color: "#c4c5be", padding: "20px 24px", textAlign: "center", fontSize: "12px", lineHeight: 1.8, borderTop: "1px solid rgba(255,255,255,0.12)" }}
        >
          Website creation and copyright © {new Date().getFullYear()}{" "}
          <a href="https://www.pfeuroasia.com" style={{ color: "#dec28d", textDecoration: "underline", textUnderlineOffset: "3px", display: "inline-block", padding: "4px 0" }}>
            PfEuroAsia.com
          </a>
        </div>
        <ServiceWorkerRegister />
        <ImageProtection />
        <FloatingHomeButton />
        <EuroAsiaConcierge />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
