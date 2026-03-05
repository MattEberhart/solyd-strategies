// Script to extract blog post content from fetched HTML files
const fs = require('fs');
const path = require('path');

function extractContent(html, slug) {
  // Extract title - handle both single and double quotes
  const titleMatch = html.match(/<h1[^>]*class=['"][^'"]*f_blog_title[^'"]*['"][^>]*>([\s\S]*?)<\/h1>/i);
  let title = '';
  if (titleMatch) {
    title = titleMatch[1]
      .replace(/<span[^>]*class=['"]caps['"][^>]*>([\s\S]*?)<\/span>/gi, '$1')
      .replace(/<[^>]+>/g, '')
      .trim();
  }
  
  // Extract date - handle both single and double quotes
  const dateMatch = html.match(/<a[^>]*class=['"][^'"]*f_blog_post_date[^'"]*['"][^>]*>[\s\S]*?<small>[\s\S]*?([^<]+)[\s\S]*?<\/small>[\s\S]*?<\/a>/i);
  let date = dateMatch ? dateMatch[1].trim() : '';
  
  // Extract main content from article - handle both single and double quotes
  const articleMatch = html.match(/<article[^>]*class=['"][^'"]*f_blog_post[^'"]*['"][^>]*>([\s\S]*?)<\/article>/i);
  let content = '';
  if (articleMatch) {
    let articleContent = articleMatch[1];
    // Remove header (title and date)
    articleContent = articleContent.replace(/<header[^>]*>[\s\S]*?<\/header>/gi, '');
    // Remove social links
    articleContent = articleContent.replace(/<div[^>]*class=['"][^'"]*f_blog_post_social[^'"]*['"][^>]*>[\s\S]*?<\/div>/gi, '');
    
    // Convert HTML to markdown
    // Handle images - convert to markdown image syntax
    articleContent = articleContent.replace(/<div[^>]*class=['"][^'"]*f_blog_post_images[^'"]*['"][^>]*>[\s\S]*?<img[^>]*src=['"]([^'"]+)['"][^>]*>[\s\S]*?<\/div>/gi, '\n\n![Image]($1)\n\n');
    
    // Convert list items
    articleContent = articleContent.replace(/<li[^>]*>/gi, '\n- ');
    articleContent = articleContent.replace(/<\/li>/gi, '');
    
    // Convert paragraphs
    articleContent = articleContent.replace(/<p[^>]*>/gi, '\n\n');
    articleContent = articleContent.replace(/<\/p>/gi, '');
    
    // Convert headings
    articleContent = articleContent.replace(/<h2[^>]*>/gi, '\n\n## ');
    articleContent = articleContent.replace(/<\/h2>/gi, '\n');
    articleContent = articleContent.replace(/<h3[^>]*>/gi, '\n\n### ');
    articleContent = articleContent.replace(/<\/h3>/gi, '\n');
    
    // Convert formatting
    articleContent = articleContent.replace(/<b[^>]*>/gi, '**');
    articleContent = articleContent.replace(/<\/b>/gi, '**');
    articleContent = articleContent.replace(/<strong[^>]*>/gi, '**');
    articleContent = articleContent.replace(/<\/strong>/gi, '**');
    articleContent = articleContent.replace(/<em[^>]*>/gi, '*');
    articleContent = articleContent.replace(/<\/em>/gi, '*');
    articleContent = articleContent.replace(/<i[^>]*>/gi, '*');
    articleContent = articleContent.replace(/<\/i>/gi, '*');
    
    // Convert links
    articleContent = articleContent.replace(/<a[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi, '[$2]($1)');
    
    // Handle caps spans
    articleContent = articleContent.replace(/<span[^>]*class=['"]caps['"][^>]*>([\s\S]*?)<\/span>/gi, '$1');
    
    // Clean up
    articleContent = articleContent.replace(/<br\s*\/?>/gi, '\n');
    articleContent = articleContent.replace(/<small[^>]*>/gi, '');
    articleContent = articleContent.replace(/<\/small>/gi, '');
    articleContent = articleContent.replace(/<[^>]+>/g, '');
    articleContent = articleContent.replace(/&nbsp;/g, ' ');
    articleContent = articleContent.replace(/&amp;/g, '&');
    articleContent = articleContent.replace(/&lt;/g, '<');
    articleContent = articleContent.replace(/&gt;/g, '>');
    articleContent = articleContent.replace(/&quot;/g, '"');
    articleContent = articleContent.replace(/&#8217;/g, "'");
    articleContent = articleContent.replace(/\n\s*\n\s*\n+/g, '\n\n');
    content = articleContent.trim();
  }
  
  // Extract image URL from listing page (thumbnail) - use the image from blog listing
  let imageUrl = '';
  if (slug === 'marketing-deep-dive-into-seo-and-sem') {
    imageUrl = 'https://format.creatorcdn.com/092e1660-8aa8-4de6-947c-63c29dbd1049/0/0/0/0,44,500,382,200,200/0-0-0/398262f5-7740-45ef-96b9-6c7e506a625f/1/2/COPY+of+SEO+and+SEM+Blog+Picture.png?fjkss=exp=2085663043~hmac=52ad1c400298ec2486db719a088ac0b01bc835c1604f213fab235dc65eeefa8c';
  } else if (slug === 'exploring-wild-alaska-pollock') {
    imageUrl = 'https://format.creatorcdn.com/092e1660-8aa8-4de6-947c-63c29dbd1049/0/0/0/348,1073,1803,2056,200,200/0-0-0/abd7fa98-04c9-42f3-b829-b5623601d4f1/1/2/IMG_5192_caeugz.heic?fjkss=exp=2085663043~hmac=fd07c775984aadcdfc2d0dcf645fad5c0f2196ac26ebc01d3d03dd9fa2b74cb5';
  } else if (slug === 'programs-useful-for-content-creators-and-graphic-designers') {
    imageUrl = 'https://format.creatorcdn.com/092e1660-8aa8-4de6-947c-63c29dbd1049/0/0/0/169,1098,2220,2484,200,200/0-0-0/9cdc9066-49b3-44a3-9de8-6253b5e02f4e/1/2/nathan-dumlao-kLmt1mpGJVg-unsplash.jpg?fjkss=exp=2085663043~hmac=543adc923274034df07832a0799d155b512dcd45417c02af5ce4372b774e91d9';
  }
  
  // Extract excerpt from listing page data
  let excerpt = '';
  if (slug === 'marketing-deep-dive-into-seo-and-sem') {
    excerpt = 'WRITTEN FOR GENUINE ALASKA POLLOCK PRODUCERS: https://bit.ly/3PTNeBk SEO is a concept many marketing or communications specialists know, but do we truly understand each and every step that goes into effective and strategic SEO? In the past year, GAPP has begun working with our PR firm, Ketchum, on our SEO and…';
  } else if (slug === 'exploring-wild-alaska-pollock') {
    excerpt = '*WRITTEN FOR THE ASSOCIATION OF GENUINE ALASKA POLLOCK PRODUCERS (GAPP) Wild Alaska Pollock comes in a variety of different product forms, but those of you in the industry are not surprised by that, right? It\'s an incredibly versatile fish. By diving deeper into the different ways people can utilize our…';
  } else if (slug === 'programs-useful-for-content-creators-and-graphic-designers') {
    excerpt = 'If you\'re into social media and graphic design- listen up. After a couple of years spent in the content creation business, I\'d like to think I have some pretty good leads into how to make your digital marketing job easier and get the timing-consuming tasks done so you can focus…';
  }
  
  return { title, date, content, imageUrl, excerpt };
}

function parseDate(dateStr) {
  // Parse dates like "June 2, 2022"
  const months = {
    'january': '01', 'february': '02', 'march': '03', 'april': '04',
    'may': '05', 'june': '06', 'july': '07', 'august': '08',
    'september': '09', 'october': '10', 'november': '11', 'december': '12'
  };
  
  const match = dateStr.match(/(\w+)\s+(\d+),\s+(\d+)/i);
  if (match) {
    const month = months[match[1].toLowerCase()] || '01';
    const day = match[2].padStart(2, '0');
    const year = match[3];
    return `${year}-${month}-${day}`;
  }
  return dateStr;
}

const blogPosts = [
  'marketing-deep-dive-into-seo-and-sem',
  'exploring-wild-alaska-pollock',
  'programs-useful-for-content-creators-and-graphic-designers',
];

const results = [];
for (const slug of blogPosts) {
  const htmlPath = path.join(__dirname, '..', `${slug}.html`);
  if (fs.existsSync(htmlPath)) {
    const html = fs.readFileSync(htmlPath, 'utf8');
    const extracted = extractContent(html, slug);
    extracted.slug = slug;
    extracted.date = parseDate(extracted.date);
    results.push(extracted);
    console.log(`Extracted: ${slug}`);
    console.log(`  Title: ${extracted.title.substring(0, 50)}...`);
    console.log(`  Date: ${extracted.date}`);
    console.log(`  Content length: ${extracted.content.length} chars`);
  }
}

// Save extracted data
fs.writeFileSync(
  path.join(__dirname, '..', 'extracted-blog-data.json'),
  JSON.stringify(results, null, 2)
);
console.log('\nExtracted data saved to extracted-blog-data.json');
