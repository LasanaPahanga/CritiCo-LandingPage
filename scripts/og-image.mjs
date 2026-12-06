// Builds public/assets/og-image.png (1200x630), the social share image.
// Run: node scripts/og-image.mjs
import sharp from 'sharp'
import { readFileSync } from 'node:fs'

const logo = readFileSync('public/assets/critico.svg', 'utf8')
  .replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '')

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#f6f7f9"/>
  <rect x="0.5" y="0.5" width="1199" height="629" fill="none" stroke="#111827" stroke-opacity="0.08"/>
  <g transform="translate(96 96) scale(2.4)" color="#111827" style="color:#111827">${logo.replaceAll('#D5DBE6', '#111827')}</g>
  <text x="96" y="296" font-family="JetBrains Mono, Liberation Mono, monospace" font-size="22" fill="#1f4fd1">00  <tspan fill="#667085">Bespoke engineering for high-growth teams</tspan></text>
  <text x="96" y="388" font-family="Liberation Sans, Arial, sans-serif" font-size="64" font-weight="500" fill="#111827" letter-spacing="-1.5">Custom software and AI systems,</text>
  <text x="96" y="464" font-family="Liberation Sans, Arial, sans-serif" font-size="64" font-weight="500" fill="#111827" letter-spacing="-1.5">built around how you work</text>
  <text x="96" y="548" font-family="Liberation Mono, monospace" font-size="24" fill="#4b5565">critico.live</text>
</svg>`

await sharp(Buffer.from(svg)).png().toFile('public/assets/og-image.png')
console.log('wrote public/assets/og-image.png')
