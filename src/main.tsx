import { hydrate, prerender as ssr } from 'preact-iso'
import './index.css'
import { App } from './app.tsx'

// In the browser, attach to the HTML that was prerendered at build time.
if (typeof window !== 'undefined') {
  hydrate(<App />, document.getElementById('app')!)
}

// Called by @preact/preset-vite at build time, so crawlers receive the full
// page content as HTML instead of an empty <div id="app">.
export async function prerender() {
  const { html } = await ssr(<App />)
  // Single-page site: don't crawl in-page links (mailto:, #anchors, etc.).
  return { html, links: new Set<string>() }
}
