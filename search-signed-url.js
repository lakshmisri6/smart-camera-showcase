const fs = require('fs');

const contentPath = 'C:\\Users\\laksh\\.gemini\\antigravity-ide\\brain\\fe2828bc-cc8e-4586-926e-c1fe10dd0355\\.system_generated\\steps\\75\\content.md';
const content = fs.readFileSync(contentPath, 'utf8');

console.log('Searching for output/model URL with query parameters...');
const regex = /https:\/\/assets\.meshy\.ai\/[^\s"'`<>]*?output\/model\.[a-z0-9?=&_-]+/gi;
const matches = content.match(regex);
console.log('Matches:', matches);

if (!matches) {
  console.log('No direct matches. Let\'s search for substring "output/model" and print surrounding text...');
  let idx = 0;
  while ((idx = content.indexOf('output/model', idx)) !== -1) {
    console.log(`Found "output/model" at index ${idx}: ${content.substring(idx - 100, idx + 200)}`);
    idx += 'output/model'.length;
  }
}
