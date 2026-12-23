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
const assetSrc = path.join(root, 'assets', 'app-logo.png');
const assetOut = path.join(out, 'assets');
fs.mkdirSync(assetOut, { recursive: true });
if (!fs.existsSync(assetSrc)) throw new Error('Missing app logo asset');
fs.copyFileSync(assetSrc, path.join(assetOut, 'app-logo.png'));
console.log('Copied app and logo into www/.');
