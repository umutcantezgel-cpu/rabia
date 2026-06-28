const fs = require('fs');
const path = require('path');

function replaceTokens(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  content = content.replace(/text-apple-gray-900/g, 'text-text-ink');
  content = content.replace(/bg-apple-gray-900/g, 'bg-text-ink');
  content = content.replace(/text-apple-gray-800/g, 'text-text-ink');
  content = content.replace(/bg-apple-gray-800/g, 'bg-text-body');
  content = content.replace(/text-apple-gray-700/g, 'text-text-body');
  content = content.replace(/bg-apple-gray-700/g, 'bg-text-body');
  content = content.replace(/text-apple-gray-600/g, 'text-text-muted');
  content = content.replace(/text-apple-gray-500/g, 'text-text-soft');
  content = content.replace(/text-apple-gray-400/g, 'text-text-soft');
  content = content.replace(/bg-apple-gray-200/g, 'bg-cream-bg');
  content = content.replace(/border-apple-gray-[0-9]{3}/g, 'border-cream-bg');
  content = content.replace(/bg-apple-gray-[0-9]{2,3}/g, 'bg-blush-bg');
  
  // also fix text-rose to text-pink just in case
  content = content.replace(/text-rose-([0-9]{3})/g, 'text-pink-$1');
  content = content.replace(/bg-rose-([0-9]{3})/g, 'bg-pink-$1');
  content = content.replace(/from-rose-([0-9]{3})/g, 'from-pink-$1');
  
  fs.writeFileSync(filePath, content);
}

function walk(dir) {
  fs.readdirSync(dir).forEach(file => {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      walk(fullPath);
    } else if (fullPath.endsWith('.jsx') || fullPath.endsWith('.tsx') || fullPath.endsWith('.js')) {
      replaceTokens(fullPath);
    }
  });
}

walk('/Users/umurey/Downloads/antigravity 2/unsere-geschichte/src/');
console.log("Colors replaced.");
