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

  // Web logo and Windows icon.
  await fs.promises.writeFile(path.join(assets, 'app-icon.png'), png);
  // capacitor-assets default source filename for Android launcher icons.
  await fs.promises.writeFile(path.join(assets, 'icon.png'), png);
  await fs.promises.writeFile(path.join(assets, 'icon-only.png'), png);
  await fs.promises.writeFile(path.join(assets, 'app-logo.png'), await sharp(png).resize(512, 512).png().toBuffer());
  await fs.promises.writeFile(path.join(assets, 'app-icon.ico'), await pngToIco(png));

  // Capacitor custom-mode Android adaptive icon sources.
  // Keep the foreground artwork inside the safe center area to avoid launcher masking.
  const foreground = await sharp(png)
    .resize(720, 720, { fit: 'contain' })
    .extend({ top: 152, bottom: 152, left: 152, right: 152, background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();
  const background = await sharp({
    create: { width: 1024, height: 1024, channels: 4, background: { r: 0, g: 92, b: 43, alpha: 1 } }
  }).png().toBuffer();
  await fs.promises.writeFile(path.join(assets, 'icon-foreground.png'), foreground);
  await fs.promises.writeFile(path.join(assets, 'icon-background.png'), background);

  await fs.promises.writeFile(
    path.join(assets, 'splash.png'),
    await sharp(png).resize(2732, 2732, { fit: 'contain', background: '#ffffff' }).png().toBuffer()
  );
  console.log('Generated web logo, Windows icon, Android adaptive icon layers, and splash asset.');
})().catch(e => { console.error(e); process.exit(1); });
