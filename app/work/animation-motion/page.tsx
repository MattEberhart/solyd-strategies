import Image from 'next/image';

export const metadata = {
  title: "Animated Graphics & GIFs — Motion Design Portfolio",
  description:
    "Browse Lydia Moore's portfolio of animated graphics and GIFs created for brands and social media. Motion design for small businesses, social campaigns, and digital marketing.",
  alternates: { canonical: 'https://www.solydstrategies.com/work/animation-motion' },
  openGraph: {
    url: 'https://www.solydstrategies.com/work/animation-motion',
    title: "Animated Graphics & GIFs | Solyd Strategies",
    description: "Motion design and animated GIFs for brands and social media by Lydia Moore.",
  },
};

const items = [
  { src: '/images/work/animation-motion/surimi-types.gif', title: 'Different Types of Surimi Seafood' },
  { src: '/images/work/animation-motion/deep-dive-seo.gif', title: 'Blog Promotion Animated Graphic' },
  { src: '/images/work/animation-motion/magic-fish.gif', title: 'Sustainability Seafood Animated Graphic' },
  { src: '/images/work/animation-motion/email-banner-1.gif', title: 'Animated Email Header/Banner' },
  { src: '/images/work/animation-motion/email-banner-2.gif', title: 'Animated Email Header/Banner' },
  { src: '/images/work/animation-motion/social-promo.gif', title: 'Social Media Promotional Graphic' },
  { src: '/images/work/animation-motion/carbon-footprint.gif', title: 'Carbon Footprint Number for Instagram' },
  { src: '/images/work/animation-motion/crab-cakes.gif', title: 'Crab Cakes GIF' },
];

export default function AnimationMotion() {
  return (
    <div className="bg-white py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold tracking-widest uppercase text-center mb-10" style={{ color: '#021323' }}>
          Animation and GIFs
        </h1>
        <div className="columns-1 sm:columns-2 md:columns-3 gap-4 space-y-4">
          {items.map((item, i) => (
            <div key={i} className="break-inside-avoid">
              <Image
                src={item.src}
                alt={item.title}
                width={550}
                height={550}
                className="w-full h-auto"
                unoptimized
              />
              <p className="text-xs text-center mt-1 pb-1" style={{ color: '#021323' }}>
                {item.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
