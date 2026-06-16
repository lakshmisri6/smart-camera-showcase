const fs = require('fs');
const https = require('https');
const path = require('path');

const url = 'https://assets.meshy.ai/misc/cdn-models/fa66c277-865e-4b05-9286-5d173842ce42/tasks/019e583f-afbd-7b22-af21-8b5cd1fc5c3d/output/model.meshy?sign=1779753600-dfda3ea707477f58ab983ae38e7df77d';
const dest = path.join(__dirname, 'public', 'model.glb');

console.log('Downloading 3D model from signed URL...');
console.log('Saving to:', dest);

const file = fs.createWriteStream(dest);

https.get(url, (response) => {
  if (response.statusCode !== 200) {
    console.error(`Failed to download: ${response.statusCode} ${response.statusMessage}`);
    return;
  }

  response.pipe(file);

  file.on('finish', () => {
    file.close();
    console.log('Download completed successfully!');
    const stats = fs.statSync(dest);
    console.log(`File size: ${(stats.size / (1024 * 1024)).toFixed(2)} MB`);
  });
}).on('error', (err) => {
  fs.unlink(dest, () => {});
  console.error('Error downloading file:', err.message);
});
