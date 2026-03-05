import Image from 'next/image';

export const metadata = {
  title: "Poster & Print Media Design Portfolio",
  description:
    "View Lydia Moore's print design portfolio featuring posters, flyers, and print media created for brands, events, and marketing campaigns.",
  alternates: { canonical: 'https://www.solydstrategies.com/work/print-media' },
  openGraph: {
    url: 'https://www.solydstrategies.com/work/print-media',
    title: "Poster & Print Media Design | Solyd Strategies",
    description: "Print design portfolio: posters, flyers, and print media by Lydia Moore.",
  },
};

const items = [
  { src: '/images/work/print-media/tshirt-design.png', title: 'Tshirt Design' },
  { src: '/images/work/print-media/tshirt-photo-shoot.jpg', title: 'Tshirt Design for Photo Shoot' },
  { src: '/images/work/print-media/postcard.png', title: 'Postcard Design' },
  { src: '/images/work/print-media/step-repeat.jpg', title: 'Step and Repeat for Nonprofit Partnership Event' },
  { src: '/images/work/print-media/poster-earthy.png', title: 'Poster Design' },
  { src: '/images/work/print-media/outdoor-signage.jpg', title: 'Outdoor Signage' },
  { src: '/images/work/print-media/raw-cat.png', title: 'Poster Design for Raw & Rebellious' },
  { src: '/images/work/print-media/raw-martini.png', title: 'Poster Design for Raw & Rebellious' },
  { src: '/images/work/print-media/raw-rose-lips.png', title: 'Poster Design for Raw & Rebellious' },
  { src: '/images/work/print-media/raw-sweet-nothings.png', title: 'Poster Design for Raw & Rebellious' },
  { src: '/images/work/print-media/holiday-card.png', title: 'Holiday Greeting Card' },
  { src: '/images/work/print-media/poster-optimistic.png', title: 'Poster Design' },
  { src: '/images/work/print-media/recipe-card.jpg', title: 'Recipe Card' },
];

export default function PrintMedia() {
  return (
    <div className="bg-white py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold tracking-widest uppercase text-center mb-10" style={{ color: '#021323' }}>
          Posters and Print Media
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
