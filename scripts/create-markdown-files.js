// Script to create markdown files from extracted blog data
const fs = require('fs');
const path = require('path');

const extractedData = JSON.parse(
  fs.readFileSync(path.join(__dirname, '..', 'extracted-blog-data.json'), 'utf8')
);

const blogDir = path.join(__dirname, '..', 'content', 'blog');

// Ensure directory exists
if (!fs.existsSync(blogDir)) {
  fs.mkdirSync(blogDir, { recursive: true });
}

extractedData.forEach((post) => {
  const frontmatter = `---
title: "${post.title}"
date: "${post.date}"
excerpt: "${post.excerpt}"
category: "${post.slug === 'marketing-deep-dive-into-seo-and-sem' ? 'Digital Marketing' : 'Content Creation'}"
imageUrl: "${post.imageUrl}"
---

${post.content}
`;

  const filePath = path.join(blogDir, `${post.slug}.md`);
  fs.writeFileSync(filePath, frontmatter, 'utf8');
  console.log(`Created: ${filePath}`);
});

console.log(`\nCreated ${extractedData.length} markdown files`);
