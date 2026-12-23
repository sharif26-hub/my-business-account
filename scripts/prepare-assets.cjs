const fs = require('fs');
const path = require('path');
const sharp = require('sharp');
const pngToIco = require('png-to-ico');
const root = path.resolve(__dirname, '..');
const assets = path.join(root, 'assets');
(async () => {
  fs.mkdirSync(assets, { recursive: true });
  const svg = fs.readFileSync(path.join(assets, 'app-icon.svg'));
  const png = await sharp(svg).resize(1024, 1024).png().toBuffer();
  await fs.promises.writeFile(path.join(assets, 'app-icon.png'), png);
  await fs.promises.writeFile(path.join(assets, 'icon-only.png'), png);
  await fs.promises.writeFile(path.join(assets, 'app-logo.png'), await sharp(png).resize(512,512).png().toBuffer());
  await fs.promises.writeFile(path.join(assets, 'app-icon.ico'), await pngToIco(png));
  await fs.promises.writeFile(path.join(assets, 'splash.png'), await sharp(png).resize(2732,2732,{fit:'contain',background:'#ffffff'}).png().toBuffer());
  console.log('Generated PNG, ICO and Capacitor icon assets.');
})().catch(e => { console.error(e); process.exit(1); });
