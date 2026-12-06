import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import { getPage, headElements } from './src/seo'
import { faqs } from './src/content'

// Static pages built on the taste-skill kit (public/assets). Each page is plain HTML; this plugin fills
// in the shared partials (head, nav, footer, logo), the per-page SEO head and the FAQ from src/content.ts.

const root = __dirname
const partial = (name: string) => readFileSync(resolve(root, `src/partials/${name}.html`), 'utf8')

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const seoHead = (path: string) => {
  const page = getPage(path)
  const tags = [...headElements(page)].map(({ type, props, children }) => {
    const attrs = Object.entries(props).map(([k, v]) => `${k}="${esc(v)}"`).join(' ')
    return type === 'script' ? `<script ${attrs}>${children ?? ''}</script>` : `<${type} ${attrs}>`
  })
  return [`<title>${esc(page.title)}</title>`, ...tags].map((t) => `    ${t}`).join('\n')
}

const faqHtml = faqs
  .map(({ q, a }) => `<div class="faq__item"><h3>${esc(q)}</h3><p>${esc(a)}</p></div>`)
  .join('\n          ')

function pages(): Plugin {
  return {
    name: 'critico-pages',
    transformIndexHtml: {
      order: 'pre',
      handler(html, ctx) {
        const path = ctx.path.replace(/index\.html$/, '').replace(/\/$/, '') || '/'
        let out = html
        // partials may hold the logo partial, so fill twice
        for (let i = 0; i < 2; i++) out = out.replace(/<!--partial:([\w-]+)-->/g, (_, name) => partial(name))
        out = out
          .replace('<!--seo-->', seoHead(path))
          .replace('<!--faqs-->', faqHtml)
          // links into the home page's sections: "#id" on the home page, "/#id" elsewhere
          .replace(/__B__/g, path === '/' ? '' : '/')
        return out
      },
    },
  }
}

export default defineConfig({
  base: '/',
  plugins: [pages()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(root, 'index.html'),
        privacy: resolve(root, 'privacy-policy/index.html'),
      },
    },
  },
})
