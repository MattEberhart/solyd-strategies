import Link from 'next/link';
import { getSortedPostsData } from '@/lib/blog';

export const metadata = {
  title: "Blog — Digital Marketing, Design & Content Creation Tips",
  description:
    "Insights and articles from Lydia Moore on social media management, graphic design, content creation, SEO, and digital marketing strategy for small businesses.",
  alternates: { canonical: 'https://www.solydstrategies.com/blog' },
  openGraph: {
    url: 'https://www.solydstrategies.com/blog',
    title: "Blog | Solyd Strategies — Digital Marketing & Design Insights",
    description:
      "Articles on social media management, graphic design, content creation, and digital marketing strategy by Lydia Moore.",
  },
};

export default function Blog() {
  const allPostsData = getSortedPostsData();

  return (
    <div className="bg-white py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-bold tracking-widest uppercase mb-10" style={{ color: '#021323' }}>
          BLOG
        </h1>

        <div>
          {allPostsData.map((post, index) => (
            <div key={post.slug}>
              <Link href={`/blog/${post.slug}`} className="flex gap-5 items-start group py-2">
                {post.imageUrl && (
                  <div
                    style={{ backgroundImage: `url('${post.imageUrl}')` }}
                    className="flex-shrink-0 w-24 h-24 bg-gray-200 bg-cover bg-center"
                  />
                )}
                <div style={{ color: '#021323' }}>
                  <h4 className="text-lg font-semibold group-hover:opacity-70 transition-opacity mb-1">
                    {post.title}
                  </h4>
                  <p className="text-xs opacity-50 mb-2">
                    {new Date(post.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                  <p className="text-sm leading-relaxed opacity-80">{post.excerpt}</p>
                </div>
              </Link>
              {index < allPostsData.length - 1 && (
                <hr className="my-4 border-gray-200" />
              )}
            </div>
          ))}

          {allPostsData.length === 0 && (
            <p className="text-sm opacity-60" style={{ color: '#021323' }}>No blog posts yet. Check back soon!</p>
          )}
        </div>
      </div>
    </div>
  );
}
