import type { Metadata } from "next";
import { Raleway } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
  display: "swap",
});

const BASE = 'https://www.solydstrategies.com';
const OG_IMAGE = `${BASE}/images/home/photo-3.jpg`;

export const metadata: Metadata = {
  metadataBase: new URL(BASE),
  title: {
    default: "Solyd Strategies | Social Media Management, Graphic Design & Content Creation — Charlotte, NC",
    template: "%s | Solyd Strategies",
  },
  description:
    "Lydia Moore is a freelance social media manager, graphic designer, and content creator based in Charlotte, NC. Available for social media management, brand identity design, animated graphics, and digital marketing strategy — locally and remotely.",
  keywords: [
    "social media manager Charlotte NC",
    "graphic designer Charlotte NC",
    "content creator Charlotte NC",
    "freelance digital marketer Charlotte",
    "brand identity design Charlotte",
    "social media marketing Charlotte NC",
    "freelance graphic design",
    "small business social media management",
    "animated graphics designer",
    "digital marketing strategy",
    "content creation services",
    "Solyd Strategies",
    "Lydia Moore",
  ],
  authors: [{ name: "Lydia Moore", url: `${BASE}/about` }],
  creator: "Lydia Moore",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: BASE,
    siteName: "Solyd Strategies",
    title: "Solyd Strategies | Social Media Management, Graphic Design & Content Creation",
    description:
      "Lydia Moore is a freelance social media manager, graphic designer, and content creator based in Charlotte, NC. Available locally and remotely.",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Lydia Moore — Solyd Strategies" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Solyd Strategies | Social Media, Graphic Design & Content Creation",
    description:
      "Freelance social media management, graphic design, and content creation. Charlotte, NC — available remotely.",
    images: [OG_IMAGE],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: BASE },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${BASE}/#business`,
      name: "Solyd Strategies LLC",
      alternateName: "Solyd Strategies",
      url: BASE,
      telephone: "+1-256-975-0182",
      email: "solyd.strategies@gmail.com",
      founder: { "@id": `${BASE}/#lydia` },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Charlotte",
        addressRegion: "NC",
        addressCountry: "US",
      },
      areaServed: [
        { "@type": "City", name: "Charlotte", containedInPlace: { "@type": "State", name: "North Carolina" } },
        { "@type": "Country", name: "United States" },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Digital Marketing & Design Services",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Social Media Management" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Graphic Design" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Content Creation" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Brand Identity Design" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Animated Graphics and GIFs" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Digital Marketing Strategy" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "UX Design" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Print and Poster Design" } },
        ],
      },
      sameAs: [
        "http://instagram.com/lydiamoore16",
        "https://www.linkedin.com/in/lydia-moore",
      ],
    },
    {
      "@type": "Person",
      "@id": `${BASE}/#lydia`,
      name: "Lydia Moore",
      jobTitle: "Digital Marketing & Design Strategist",
      url: `${BASE}/about`,
      worksFor: { "@id": `${BASE}/#business` },
      knowsAbout: [
        "Social Media Management",
        "Graphic Design",
        "Content Creation",
        "Brand Identity",
        "Digital Marketing",
        "Animated Graphics",
        "UX Design",
      ],
      sameAs: [
        "http://instagram.com/lydiamoore16",
        "https://www.linkedin.com/in/lydia-moore",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${BASE}/#website`,
      url: BASE,
      name: "Solyd Strategies",
      publisher: { "@id": `${BASE}/#business` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${raleway.variable} antialiased`}>
        <Navigation />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
