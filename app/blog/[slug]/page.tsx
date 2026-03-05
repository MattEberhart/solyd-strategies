import { getPostData, getAllPostSlugs } from '@/lib/blog';
import { notFound } from 'next/navigation';

const BASE = 'https://www.solydstrategies.com';

export async function generateStaticParams() {
  try {
    const slugs = getAllPostSlugs();
    return slugs.map((slug) => ({ slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params;
    const postData = await getPostData(slug);
    const url = `${BASE}/blog/${slug}`;
    return {
      title: postData.title,
      description: postData.excerpt,
      alternates: { canonical: url },
      openGraph: {
        type: 'article',
        url,
        title: postData.title,
        description: postData.excerpt,
        publishedTime: postData.date,
        authors: ['Lydia Moore'],
        ...(postData.imageUrl ? { images: [{ url: postData.imageUrl, alt: postData.title }] } : {}),
      },
      twitter: {
        card: 'summary_large_image',
        title: postData.title,
        description: postData.excerpt,
        ...(postData.imageUrl ? { images: [postData.imageUrl] } : {}),
      },
    };
  } catch {
    return { title: 'Post Not Found' };
  }
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let postData;
  try {
    postData = await getPostData(slug);
  } catch {
    notFound();
  }

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: postData.title,
    description: postData.excerpt,
    datePublished: postData.date,
    author: {
      '@type': 'Person',
      name: 'Lydia Moore',
      url: `${BASE}/about`,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Solyd Strategies',
      url: BASE,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${BASE}/blog/${slug}`,
    },
    ...(postData.imageUrl ? { image: postData.imageUrl } : {}),
  };

  return (
    <div className="bg-white py-12 px-4">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <div className="max-w-2xl mx-auto">
        <article style={{ color: '#021323' }}>
          <time className="block text-xs opacity-50 mb-3" dateTime={postData.date}>
            {new Date(postData.date).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </time>
          <h1 className="text-3xl font-bold mb-8">
            {postData.title}
          </h1>
          <div
            className="blog-content leading-relaxed"
            dangerouslySetInnerHTML={{ __html: postData.contentHtml || '' }}
          />
        </article>
      </div>
    </div>
  );
}
