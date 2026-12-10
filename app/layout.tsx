import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://pestraidcleaning.co.ke"),

  /* ── Titles ── */
  title: {
    default: "Pestraid Cleaning | Professional Cleaning Services Nairobi",
    template: "%s | Pestraid Cleaning",
  },

  /* ── Description ── */
  description:
    "Professional cleaning services across Nairobi: home, office, carpet & sofa, post-construction and deep cleaning. Pestraid Cleaning is a Pestraid Kenya service. Call 0710 907 628, open 24 hours.",

  /* ── Keywords ── */
  keywords: [
    "cleaning services Nairobi",
    "professional cleaners Kenya",
    "home cleaning Nairobi",
    "house cleaning Nairobi",
    "office cleaning Nairobi",
    "commercial cleaning Nairobi",
    "carpet cleaning Kenya",
    "sofa cleaning Nairobi",
    "deep cleaning Nairobi",
    "post-construction cleaning Nairobi",
    "after construction cleaning Kenya",
    "Pestraid Cleaning Kenya",
    "cleaning company Kenya",
    "domestic cleaning Nairobi",
    "move-in cleaning Nairobi",
    "move-out cleaning Nairobi",
    "spring cleaning Nairobi",
    "cleaning services Kilimani",
    "cleaning services Westlands",
    "cleaning services Karen Nairobi",
  ],

  /* ── Authorship ── */
  applicationName: "Pestraid Cleaning",
  publisher: "Pestraid Kenya",

  /* ── Icons ── */
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png" },
      { url: "/favicon.ico" },
    ],
    shortcut: "/favicon.png",
    apple: [
      { url: "/favicon.png", sizes: "180x180", type: "image/png" },
    ],
    other: [
      { rel: "mask-icon", url: "/favicon.png" },
    ],
  },

  /* ── Web App Manifest ── */
  manifest: "/site.webmanifest",

  /* ── Robots ── */
  robots: {
    index: true,
    follow: true,
    "max-snippet": -1,
    "max-image-preview": "large",
    "max-video-preview": -1,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
    },
  },

  /* ── Open Graph ── */
  openGraph: {
    type: "website",
    locale: "en_KE",
    url: "https://pestraidcleaning.co.ke",
    siteName: "Pestraid Cleaning",
    title: "Pestraid Cleaning | Professional Cleaning Services Nairobi",
    description:
      "Professional cleaning services in Nairobi - home, office, carpet & post-construction cleaning. A Pestraid Kenya service. Call 0710 907 628.",
    images: [
      {
        url: "https://pestraidcleaning.co.ke/hero-banner.jpg",
        width: 1200,
        height: 630,
        alt: "Pestraid Cleaning Kenya - Professional Cleaning Services Nairobi",
        type: "image/jpeg",
      },
    ],
  },

  /* ── Twitter / X ── */
  twitter: {
    card: "summary_large_image",
    title: "Pestraid Cleaning | Professional Cleaning Services Nairobi",
    description:
      "Professional cleaning services across Nairobi. Home, office, carpet & deep cleaning. Call 0710 907 628 for a free quote.",
    images: ["https://pestraidcleaning.co.ke/hero-banner.jpg"],
  },

  /* Canonicals are set per page; a canonical here would leak onto every page. */

  /* ── Category ── */
  category: "Cleaning Services",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-KE" className={`${inter.variable} ${outfit.variable}`} data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "LocalBusiness",
                  "@id": "https://pestraid.co.ke/#business",
                  name: "Pestraid Kenya",
                  url: "https://pestraid.co.ke/",
                  telephone: "+254710907628",
                  email: "sales@pestraid.co.ke",
                  address: {
                    "@type": "PostalAddress",
                    streetAddress: "Argwings Kodhek Road, Rose Avenue",
                    addressLocality: "Nairobi",
                    addressRegion: "Nairobi County",
                    addressCountry: "KE",
                  },
                  openingHours: "Mo-Su 00:00-23:59",
                  hasMap: "https://share.google/1MTOyrmW2zB3KfZWp",
                },
                {
                  "@type": "WebSite",
                  "@id": "https://pestraidcleaning.co.ke/#website",
                  url: "https://pestraidcleaning.co.ke",
                  name: "Pestraid Cleaning",
                  inLanguage: "en-KE",
                  publisher: { "@id": "https://pestraid.co.ke/#business" },
                },
                {
                  "@type": "Service",
                  "@id": "https://pestraidcleaning.co.ke/#cleaning",
                  name: "Professional Cleaning Services in Nairobi",
                  serviceType: "Cleaning",
                  url: "https://pestraidcleaning.co.ke",
                  provider: { "@id": "https://pestraid.co.ke/#business" },
                  areaServed: [
                    { "@type": "City", name: "Nairobi" },
                    { "@type": "Place", name: "Kilimani" },
                    { "@type": "Place", name: "Westlands" },
                    { "@type": "Place", name: "Karen" },
                    { "@type": "Place", name: "Lavington" },
                    { "@type": "Place", name: "Parklands" },
                    { "@type": "Place", name: "Lang'ata" },
                    { "@type": "Place", name: "Upperhill" },
                  ],
                  hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: "Professional Cleaning Services",
                    itemListElement: [
                      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Home & House Cleaning", url: "https://pestraidcleaning.co.ke/services#home-cleaning" } },
                      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Office & Commercial Cleaning", url: "https://pestraidcleaning.co.ke/services#office-cleaning" } },
                      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Carpet Cleaning", url: "https://pestraidcleaning.co.ke/services#carpet-cleaning" } },
                      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Sofa & Upholstery Cleaning", url: "https://pestraidcleaning.co.ke/services#sofa-cleaning" } },
                      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Post-Construction Cleaning", url: "https://pestraidcleaning.co.ke/services#construction-cleaning" } },
                      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Deep Cleaning", url: "https://pestraidcleaning.co.ke/services#deep-cleaning" } },
                    ],
                  },
                },
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
