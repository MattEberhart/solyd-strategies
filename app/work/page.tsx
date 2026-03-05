import Link from 'next/link';
import Image from 'next/image';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Portfolio — Graphic Design, Social Media & Content Creation Work",
  description:
    "Browse Lydia Moore's portfolio of graphic design, animated graphics, print media, editorial design, UX design, and content creation work for brands and businesses.",
  alternates: { canonical: 'https://www.solydstrategies.com/work' },
  openGraph: {
    url: 'https://www.solydstrategies.com/work',
    title: "Portfolio | Solyd Strategies — Graphic Design, Animation & Content Creation",
    description:
      "View Lydia Moore's design and content portfolio: animated graphics, graphic design, print media, editorial copy, and UX design.",
  },
};

const workCategories = [
  {
    title: "Animated Graphics and GIFs",
    slug: "animation-motion",
    card: "/images/work/card-animation.png",
  },
  {
    title: "Posters and Print Media",
    slug: "print-media",
    card: "/images/work/card-print.png",
  },
  {
    title: "Editorial and Copy Design",
    slug: "editorial-copy",
    card: "/images/work/card-editorial.png",
  },
  {
    title: "Graphic Design",
    slug: "graphic-design",
    card: "/images/work/card-graphic.png",
  },
  {
    title: "UX Design",
    slug: "ux-design",
    card: "/images/work/card-ux.png",
  },
];

export default function Work() {
  const top4 = workCategories.slice(0, 4);
  const bottom1 = workCategories.slice(4);

  return (
    <div className="bg-white py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Top row: 4 cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-3">
          {top4.map((cat) => (
            <Link
              key={cat.slug}
              href={`/work/${cat.slug}`}
              className="group block"
            >
              <div className="relative overflow-hidden" style={{ aspectRatio: '4/3' }}>
                <Image
                  src={cat.card}
                  alt={cat.title}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover group-hover:opacity-90 transition-opacity"
                />
              </div>
              <p className="text-xs mt-1 text-center" style={{ color: '#021323' }}>
                {cat.title}
              </p>
            </Link>
          ))}
        </div>

        {/* Bottom row: 1 centered card */}
        <div className="flex justify-center">
          {bottom1.map((cat) => (
            <Link
              key={cat.slug}
              href={`/work/${cat.slug}`}
              className="group block w-full max-w-xs"
            >
              <div className="relative overflow-hidden" style={{ aspectRatio: '4/3' }}>
                <Image
                  src={cat.card}
                  alt={cat.title}
                  fill
                  sizes="33vw"
                  className="object-cover group-hover:opacity-90 transition-opacity"
                />
              </div>
              <p className="text-xs mt-1 text-center" style={{ color: '#021323' }}>
                {cat.title}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
