import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';

const BASE = 'https://www.solydstrategies.com';

export const metadata: Metadata = {
  title: "Contact — Hire a Freelance Social Media Manager & Graphic Designer",
  description:
    "Get in touch with Lydia Moore of Solyd Strategies. Available for freelance social media management, graphic design, content creation, and brand identity projects in Charlotte, NC and remotely. Call 256-975-0182 or email solyd.strategies@gmail.com.",
  alternates: { canonical: `${BASE}/contact` },
  openGraph: {
    url: `${BASE}/contact`,
    title: "Contact Solyd Strategies | Hire Lydia Moore — Charlotte, NC",
    description:
      "Reach out to Lydia Moore for freelance social media management, graphic design, and content creation. Charlotte, NC — available remotely.",
  },
};

const contactJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  name: 'Contact Solyd Strategies',
  url: `${BASE}/contact`,
  mainEntity: {
    '@type': 'ProfessionalService',
    name: 'Solyd Strategies LLC',
    telephone: '+1-256-975-0182',
    email: 'solyd.strategies@gmail.com',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Charlotte',
      addressRegion: 'NC',
      addressCountry: 'US',
    },
  },
};

export default function Contact() {
  return (
    <div className="bg-white py-12 px-4">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />
      <div className="max-w-3xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Left column */}
          <div style={{ color: '#021323' }}>
            <h1 className="text-2xl font-bold tracking-widest uppercase mb-6">Contact</h1>
            <p className="mb-3 leading-relaxed">
              I&apos;m available for freelance projects and creative opportunities.
            </p>
            <p className="mb-6 leading-relaxed">
              Use the form to inquire about rates and availability, or just to say hi.
            </p>
            <div className="space-y-2 text-sm">
              <p>
                <span className="font-semibold">Phone: </span>
                <a href="tel:2569750182" className="hover:opacity-70">256-975-0182</a>
              </p>
              <p>
                <span className="font-semibold">Email: </span>
                <a href="mailto:solyd.strategies@gmail.com" className="hover:opacity-70">
                  solyd.strategies@gmail.com
                </a>
              </p>
            </div>
          </div>

          {/* Right column — form */}
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
