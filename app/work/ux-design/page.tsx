import Image from 'next/image';

export const metadata = {
  title: "UX Design Portfolio — User Experience & Interface Design",
  description:
    "Browse Lydia Moore's UX design portfolio featuring user experience design, interface layouts, and digital product design for apps and websites.",
  alternates: { canonical: 'https://www.solydstrategies.com/work/ux-design' },
  openGraph: {
    url: 'https://www.solydstrategies.com/work/ux-design',
    title: "UX Design Portfolio | Solyd Strategies",
    description: "User experience and interface design portfolio by Lydia Moore.",
  },
};

const items = [
  { src: '/images/work/ux-design/gapp-ux-design.png', title: 'UX Design on GAPP Website' },
];

export default function UXDesign() {
  return (
    <div className="bg-white py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold tracking-widest uppercase text-center mb-10" style={{ color: '#021323' }}>
          UX Design
        </h1>
        <div className="max-w-lg mx-auto">
          {items.map((item, i) => (
            <div key={i}>
              <Image
                src={item.src}
                alt={item.title}
                width={550}
                height={713}
                className="w-full h-auto"
              />
              <p className="text-xs text-center mt-1" style={{ color: '#021323' }}>
                {item.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
