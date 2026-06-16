const fs = require('fs');

const contentPath = 'C:\\Users\\laksh\\.gemini\\antigravity-ide\\brain\\fe2828bc-cc8e-4586-926e-c1fe10dd0355\\.system_generated\\steps\\75\\content.md';
const content = fs.readFileSync(contentPath, 'utf8');

console.log('Searching for any URL that contains common 3D formats or keywords...');
// Match any text between quotes that starts with http(s)
const urlRegex = /https?:\/\/[^\s"'`<>]+/g;
const urls = content.match(urlRegex) || [];
const uniqueUrls = Array.from(new Set(urls));

console.log('Total URLs found:', urls.length);
console.log('Unique URLs found:', uniqueUrls.length);

const keywords = ['glb', 'gltf', 'usdz', 'obj', 'fbx', 'model', 'asset', 'download', 'share', 'laksh'];
const matchedUrls = uniqueUrls.filter(url => {
  return keywords.some(keyword => url.toLowerCase().includes(keyword));
});

console.log('Matched URLs:');
matchedUrls.forEach(url => console.log('  -', url));

console.log('\nLet\'s search for some strings containing "glb" or "gltf" or "usdz" case insensitively in general text...');
const searchString = (str) => {
  let idx = 0;
  while ((idx = content.toLowerCase().indexOf(str.toLowerCase(), idx)) !== -1) {
    console.log(`Found "${str}" at index ${idx}: ${content.substring(idx - 50, idx + 100)}`);
    idx += str.length;
    if (idx > content.length) break;
  }
};

searchString('glb');
searchString('gltf');
searchString('usdz');
searchString('model');
