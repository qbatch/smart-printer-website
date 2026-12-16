// Remakes the favicon, touch icon and social image in public/ from the app icon.
// Run after the icon changes: node scripts/make-images.mjs
import sharp from 'sharp';

const icon = 'src/assets/app-icon.png';
await sharp(icon).resize(64, 64).png().toFile('public/favicon.png');
await sharp(icon).resize(180, 180).png().toFile('public/apple-touch-icon.png');

const mask = Buffer.from('<svg width="260" height="260"><rect width="260" height="260" rx="58"/></svg>');
const rounded = await sharp(icon).resize(260, 260).composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer();
const card = Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#eef2fd"/>
  <g font-family="SF Pro Rounded, Helvetica, Arial, sans-serif" fill="#14162b">
    <text x="440" y="290" font-size="92" font-weight="700" fill="#4651cf">Outfold</text>
    <text x="444" y="362" font-size="36">See the page before you print it.</text>
    <text x="444" y="414" font-size="28" fill="#555a75">For iPhone, iPad and Mac</text>
  </g>
  <rect x="444" y="450" width="26" height="26" rx="7" fill="#0099e5"/>
  <rect x="478" y="450" width="26" height="26" rx="7" fill="#e6007e"/>
  <rect x="512" y="450" width="26" height="26" rx="7" fill="#ffd500"/>
  <rect x="546" y="450" width="26" height="26" rx="7" fill="#1c1c1c"/>
</svg>`);
await sharp(card).composite([{ input: rounded, left: 120, top: 185 }]).png().toFile('public/og-image.png');
