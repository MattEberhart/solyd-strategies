import Image from 'next/image';

export const metadata = {
  title: "Graphic Design Portfolio — Brand Identity, Social Media & Visual Design",
  description:
    "View Lydia Moore's graphic design portfolio featuring brand identity, social media graphics, visual design, and marketing materials for businesses and nonprofits.",
  alternates: { canonical: 'https://www.solydstrategies.com/work/graphic-design' },
  openGraph: {
    url: 'https://www.solydstrategies.com/work/graphic-design',
    title: "Graphic Design Portfolio | Solyd Strategies",
    description: "Brand identity, social media graphics, and visual design by Lydia Moore — Charlotte, NC.",
  },
};

const items = [
  { src: '/images/work/graphic-design/logo-creation.png', title: 'Logo Creation' },
  { src: '/images/work/graphic-design/logo-design.png', title: 'Logo Design' },
  { src: '/images/work/graphic-design/instagram-campaign.png', title: 'Instagram Campaign Graphic' },
  { src: '/images/work/graphic-design/email-banner.png', title: 'Email Banner' },
  { src: '/images/work/graphic-design/linkedin-ad-1.jpg', title: 'LinkedIn Paid Media Ad' },
  { src: '/images/work/graphic-design/linkedin-ad-2.jpg', title: 'LinkedIn Paid Media Advertisement' },
  { src: '/images/work/graphic-design/instagram-graphic-1.png', title: 'Instagram Graphic' },
  { src: '/images/work/graphic-design/instagram-graphic-2.png', title: 'Instagram Graphic' },
];

export default function GraphicDesign() {
  return (
    <div className="bg-white py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold tracking-widest uppercase text-center mb-10" style={{ color: '#021323' }}>
          Graphic Design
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
