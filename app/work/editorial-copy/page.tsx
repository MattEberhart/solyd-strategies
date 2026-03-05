import Image from 'next/image';

export const metadata = {
  title: "Editorial & Copy Design Portfolio",
  description:
    "Browse Lydia Moore's editorial and copy design work including marketing copy, content writing, and editorial layout design for brands and publications.",
  alternates: { canonical: 'https://www.solydstrategies.com/work/editorial-copy' },
  openGraph: {
    url: 'https://www.solydstrategies.com/work/editorial-copy',
    title: "Editorial & Copy Design | Solyd Strategies",
    description: "Editorial design and marketing copy portfolio by Lydia Moore.",
  },
};

const items = [
  { src: '/images/work/editorial-copy/annual-report-1.jpg', title: 'Long Form Annual Report' },
  { src: '/images/work/editorial-copy/benefits-brochure.png', title: 'Benefits Brochure' },
  { src: '/images/work/editorial-copy/sell-sheet-1.jpg', title: 'Sell Sheet' },
  { src: '/images/work/editorial-copy/sell-sheet-2.jpg', title: 'Sell Sheet' },
  { src: '/images/work/editorial-copy/annual-report-2.jpg', title: 'Long Form Annual Report' },
  { src: '/images/work/editorial-copy/blog-writing-1.gif', title: 'Blog Writing' },
  { src: '/images/work/editorial-copy/blog-writing-2.jpg', title: 'Blog Writing' },
];

export default function EditorialCopy() {
  return (
    <div className="bg-white py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold tracking-widest uppercase text-center mb-10" style={{ color: '#021323' }}>
          Editorial and Copy Design
        </h1>
        <div className="columns-1 sm:columns-2 md:columns-3 gap-4 space-y-4">
          {items.map((item, i) => (
            <div key={i} className="break-inside-avoid">
              <Image
                src={item.src}
                alt={item.title}
                width={550}
                height={700}
                className="w-full h-auto"
                unoptimized={item.src.endsWith('.gif')}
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
