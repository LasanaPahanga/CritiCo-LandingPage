import { defineConfig } from 'vite'
import preact from '@preact/preset-vite'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'node:path'
import type { Plugin } from 'vite'
import { faqs } from './src/content'

// Writes the visible FAQ into the home page's FAQPage JSON-LD, so search
// engines get exactly the questions and answers the page shows.
const faqJsonLd = (): Plugin => ({
  name: 'critico-faq-jsonld',
  transformIndexHtml(html) {
    if (!html.includes('__FAQ_JSONLD__')) return html
    const faq = {
      '@type': 'FAQPage',
      '@id': 'https://www.critico.live/#faq',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    }
    return html.replace('__FAQ_JSONLD__', JSON.stringify(faq, null, 2).replace(/\n/g, '\n    '))
  },
})

// https://vite.dev/config/
export default defineConfig({
  base: '/',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        privacy: resolve(__dirname, 'privacy-policy/index.html'),
      },
    },
  },
  plugins: [
    faqJsonLd(),
    preact({
      prerender: {
        enabled: true,
        renderTarget: '#app',
      },
    }),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      'react': 'preact/compat',
      'react-dom': 'preact/compat',
      'react/jsx-runtime': 'preact/compat/jsx-runtime',
    }
  }
})
