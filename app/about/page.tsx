import Image from 'next/image';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "About Lydia Moore — Freelance Digital Marketer & Designer, Charlotte NC",
  description:
    "Meet Lydia Moore, the founder of Solyd Strategies LLC. A Charlotte, NC-based freelance social media manager, graphic designer, and content creator with experience at nationally recognized brands, trade associations, and independent clients across the US.",
  alternates: { canonical: 'https://www.solydstrategies.com/about' },
  openGraph: {
    url: 'https://www.solydstrategies.com/about',
    title: "About Lydia Moore | Solyd Strategies — Charlotte, NC",
    description:
      "Lydia Moore is a freelance digital marketer and designer based in Charlotte, NC with a track record working for national brands, nonprofits, and small businesses.",
  },
};

export default function About() {
  return (
    <div className="bg-white py-12 px-4">
      <div className="max-w-2xl mx-auto text-center">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <Image
            src="/images/about/greater-than-logo.png"
            alt="Solyd Strategies logo"
            width={400}
            height={267}
            className="max-w-xs w-full"
          />
        </div>

        {/* Intro heading */}
        <h2 className="text-2xl font-normal italic mb-8" style={{ color: '#021323' }}>
          Let me introduce myself
        </h2>

        {/* Facts list */}
        <div className="text-left max-w-xl mx-auto space-y-3 mb-10" style={{ color: '#021323' }}>
          <p>Hi there,</p>
          <p>I&apos;m glad you here.</p>
          <p>If you&apos;re curious about me here&apos;s a few facts:</p>

          <p>1. I&apos;m a southern born girl that moved to Washington in 2021 to get a taste of the Pacific Northwest.</p>
          <p>2. You could always catch me drawing, doodling, and practicing &quot;typography&quot; by hand in my notebooks. I grew up surrounded by a family that loved art and interior design.</p>
          <p>3. I started Auburn University&apos;s first ever student-run public relations agency.</p>
          <p>4. I jump head-first into new opportunities and love building relationships with others.</p>
          <p>5. I&apos;ve worked for nationally recognized brands like Ashley Furniture Homestores, Two Maids &amp; A Mop, Chester&apos;s Chicken, Tri Pointe Homes, and Altec Industries. I&apos;ve managed social media accounts with thousands of followers for Costco food brands. All very different industries, but oh so valuable. I&apos;ve worked with countless individuals creating independent branding services for their personal use.</p>
          <p>6. At the tail end of 2020 amidst COVID-19, I decided to create my own t-shirt line, and was then offered an amazing full-time job doing social media at a trade association in Seattle.</p>
          <p>7. I worked raising awareness of Wild Alaska Pollock, flying to remote Alaskan islands to content create and build our network with the seafood community.</p>
          <p>8. I&apos;ve worked with celebrity influencers on award-winning marketing campaigns.</p>
          <p>9. I&apos;m an Enneagram 2, the &quot;Loyalist&quot;.</p>
          <p>10. I&apos;m ready to chat with you about how we can work together.</p>
        </div>

        {/* Behind the Name */}
        <div className="text-left max-w-xl mx-auto" style={{ color: '#021323' }}>
          <h2 className="text-2xl font-bold mb-6 text-center">Behind the Name</h2>

          <h2 className="text-xl font-semibold mb-3">Why &gt;?</h2>
          <p className="mb-3 leading-relaxed">
            Lydia Moore. My last name is an authentic representation of how I show up. But how...?
          </p>
          <p className="mb-3 leading-relaxed">
            I used to think I was &quot;too much&quot;, until I start figuring out that the &quot;more&quot;, the extra, or the too much, was what made me, me. I was afraid of being too serious, too loud, too quiet, too weird, too goofy, or too caring.
          </p>
          <p className="mb-8 leading-relaxed">
            Now I&apos;ve realized that&apos;s me, and no one else can take that from me. I show my heart, dedication, willingness to give more, and the constant push to be &quot;greater than &gt;&quot; I was the day before. I show up ready to give more and strive for the greatest.
          </p>

          <h2 className="text-xl font-semibold mb-3">Solyd</h2>
          <p className="mb-3 leading-relaxed">
            Cue &quot;Solyd Strategies&quot;
          </p>
          <p className="mb-3 leading-relaxed">
            After establishing a name for myself in the Seattle and Birmingham freelance world, my services grew a reputation. In late 2022 I started my business Solyd Strategies.
          </p>
          <p className="mb-3 leading-relaxed">
            Lyd, a nickname to me by many, manifested itself into what I had worked so hard to do, build authentic relationships, build SOLID, reputable work, and create solid results.
          </p>
        </div>
      </div>
    </div>
  );
}
