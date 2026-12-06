// Builds public/assets/og-image.png (1200x630), the social share image.
// Run: node scripts/og-image.mjs
import sharp from 'sharp'
import { readFileSync } from 'node:fs'

const logo = readFileSync('public/assets/critico.svg', 'utf8')
  .replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '')

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="glow" cx="50%" cy="0%" r="80%">
      <stop offset="0" stop-color="#60a5fa" stop-opacity="0.22"/>
      <stop offset="1" stop-color="#0a0d14" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="accent" x1="0" x2="1">
      <stop offset="0" stop-color="#60a5fa"/><stop offset="1" stop-color="#a855f7"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="#0a0d14"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <g transform="translate(96 96) scale(2.4)">${logo}</g>
  <text x="96" y="330" font-family="Liberation Sans, Arial, sans-serif" font-size="68" font-weight="700" fill="#edf0f5">Custom Software &amp;</text>
  <text x="96" y="412" font-family="Liberation Sans, Arial, sans-serif" font-size="68" font-weight="700" fill="url(#accent)">AI Engineering</text>
  <text x="96" y="490" font-family="Liberation Sans, Arial, sans-serif" font-size="30" fill="#858b94">For high-growth teams. You own 100% of the code.</text>
  <text x="96" y="560" font-family="Liberation Mono, monospace" font-size="24" fill="#60a5fa">critico.live</text>
</svg>`

await sharp(Buffer.from(svg)).png().toFile('public/assets/og-image.png')
console.log('wrote public/assets/og-image.png')
