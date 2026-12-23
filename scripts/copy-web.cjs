const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
const out = path.join(root, 'www');
fs.mkdirSync(out, { recursive: true });
for (const file of ['index.html']) {
  const src = path.join(root, file);
  if (!fs.existsSync(src)) throw new Error(`Missing required app file: ${file}`);
  fs.copyFileSync(src, path.join(out, file));
}
console.log('Copied the existing app into www/.');
