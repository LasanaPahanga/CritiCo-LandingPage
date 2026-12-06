// Builds public/assets/og-image.png (1200x630), the social share image.
// Run: node scripts/og-image.mjs
import sharp from 'sharp'
import { readFileSync } from 'node:fs'

const logo = readFileSync('public/assets/critico-logo.svg', 'utf8')
  .replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '')

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="glow" cx="80%" cy="0%" r="80%">
      <stop offset="0" stop-color="#2a8fd4" stop-opacity="0.20"/>
      <stop offset="1" stop-color="#f6f7f9" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="accent" x1="0" x2="1">
      <stop offset="0" stop-color="#2a8fd4"/><stop offset="1" stop-color="#2c44a8"/>
    </linearGradient>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M48 0H0V48" fill="none" stroke="#e3e8f0" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="1200" height="630" fill="#f6f7f9"/>
  <rect width="1200" height="630" fill="url(#grid)" opacity="0.7"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <g transform="translate(88 84) scale(2.4)">${logo}</g>
  <text x="96" y="330" font-family="Liberation Sans, Arial, sans-serif" font-size="68" font-weight="700" fill="#0d1424">Custom Software &amp;</text>
  <text x="96" y="412" font-family="Liberation Sans, Arial, sans-serif" font-size="68" font-weight="700" fill="url(#accent)">AI Engineering</text>
  <text x="96" y="490" font-family="Liberation Sans, Arial, sans-serif" font-size="30" fill="#5d6678">For high-growth teams. You own 100% of the code.</text>
  <text x="96" y="560" font-family="Liberation Mono, monospace" font-size="24" fill="#1f6cc2">critico.live</text>
</svg>`

await sharp(Buffer.from(svg)).png().toFile('public/assets/og-image.png')
console.log('wrote public/assets/og-image.png')
