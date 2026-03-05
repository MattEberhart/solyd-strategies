// Script to fetch individual blog post content from solydstrategies.com
// Run with: node scripts/fetch-blog-posts.js

const https = require('https');
const fs = require('fs');
const path = require('path');

function fetchPage(url) {
  return new Promise((resolve, reject) => {
    https.get(url, { rejectUnauthorized: false }, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

function extractBlogContent(html) {
  // Extract title
  const titleMatch = html.match(/<h1[^>]*class="[^"]*f_blog_title[^"]*"[^>]*>([\s\S]*?)<\/h1>/i) ||
                     html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  const title = titleMatch ? titleMatch[1].replace(/<[^>]+>/g, '').trim() : '';

  // Extract date
  const dateMatch = html.match(/<div[^>]*class="[^"]*f_blog_date[^"]*"[^>]*>([\s\S]*?)<\/div>/i);
  const date = dateMatch ? dateMatch[1].replace(/<[^>]+>/g, '').trim() : '';

  // Extract main content - look for blog body/content area
  const contentMatch = html.match(/<div[^>]*class="[^"]*f_blog_body[^"]*"[^>]*>([\s\S]*?)<\/div>/i) ||
                       html.match(/<article[^>]*>([\s\S]*?)<\/article>/i) ||
                       html.match(/<div[^>]*class="[^"]*blog[^"]*content[^"]*"[^>]*>([\s\S]*?)<\/div>/i);
  
  let content = '';
  if (contentMatch) {
    content = contentMatch[1]
      .replace(/<script[\s\S]*?<\/script>/gi, '')
      .replace(/<style[\s\S]*?<\/style>/gi, '')
      .replace(/<[^>]+>/g, '\n')
      .replace(/\n\s*\n\s*\n/g, '\n\n')
      .trim();
  }

  // Extract image URL if available
  const imageMatch = html.match(/background-image:\s*url\(['"]([^'"]+)['"]\)/i) ||
                     html.match(/<img[^>]*src=['"]([^'"]+)['"]/i);
  const imageUrl = imageMatch ? imageMatch[1] : '';

  return { title, date, content, imageUrl };
}

async function fetchBlogPost(slug) {
  const url = `https://www.solydstrategies.com/blog/${slug}`;
  console.log(`Fetching ${url}...`);
  
  try {
    const html = await fetchPage(url);
    const { title, date, content, imageUrl } = extractBlogContent(html);
    
    // Save raw HTML for inspection
    const outputDir = path.join(__dirname, '..');
    fs.writeFileSync(path.join(outputDir, `${slug}.html`), html);
    console.log(`Saved HTML to ${slug}.html`);
    
    return { slug, title, date, content, imageUrl, html };
  } catch (error) {
    console.error(`Error fetching ${slug}:`, error.message);
    return null;
  }
}

async function main() {
  const blogPosts = [
    'marketing-deep-dive-into-seo-and-sem',
    'exploring-wild-alaska-pollock',
    'programs-useful-for-content-creators-and-graphic-designers',
  ];

  const results = [];
  for (const slug of blogPosts) {
    const result = await fetchBlogPost(slug);
    if (result) {
      results.push(result);
    }
    // Small delay between requests
    await new Promise(resolve => setTimeout(resolve, 1000));
  }

  // Save results as JSON for inspection
  const outputDir = path.join(__dirname, '..');
  fs.writeFileSync(
    path.join(outputDir, 'blog-posts-data.json'),
    JSON.stringify(results, null, 2)
  );
  console.log('\nFetched blog posts data saved to blog-posts-data.json');
  console.log(`Successfully fetched ${results.length} blog posts`);
}

main();
