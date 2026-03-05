// Script to fetch content from solydstrategies.com
// Run with: node scripts/fetch-content.js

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

async function main() {
  try {
    console.log('Fetching About page...');
    const aboutHtml = await fetchPage('https://www.solydstrategies.com/about');
    fs.writeFileSync(path.join(__dirname, '../about-content.html'), aboutHtml);
    console.log('About page saved to about-content.html');
    
    console.log('Fetching Blog page...');
    const blogHtml = await fetchPage('https://www.solydstrategies.com/blog');
    fs.writeFileSync(path.join(__dirname, '../blog-content.html'), blogHtml);
    console.log('Blog page saved to blog-content.html');
  } catch (error) {
    console.error('Error:', error.message);
  }
}

main();
