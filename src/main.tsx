import { hydrate, prerender as ssr } from 'preact-iso'
import './index.css'
import { App } from './app.tsx'
import { getPage, headElements } from './seo.ts'

// In the browser, attach to the HTML that was prerendered at build time.
if (typeof window !== 'undefined') {
  hydrate(<App path={window.location.pathname} />, document.getElementById('app')!)
}

// Called by @preact/preset-vite at build time for each route, so crawlers get
// full HTML and the right <head> tags for every page.
export async function prerender(data: { url: string }) {
  const page = getPage(data.url)
  const { html } = await ssr(<App path={page.path} />)
  return {
    html,
    // Only the routes we list; in-page anchors and mailto: links are skipped.
    links: new Set(['/privacy-policy']),
    head: { lang: 'en', title: page.title, elements: headElements(page) },
  }
}
