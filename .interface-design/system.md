# CritiCo — Interface Design System

## Direction

- **Product:** a Sri Lankan engineering studio that builds custom software, AI agents and automation for growing businesses.
- **Visitor:** a founder, CTO or operations lead deciding whether this team can handle serious engineering work.
- **Character:** exact, engineered, quietly confident.
- **World:** engineering drawings. Cool paper surfaces, ink text, one cobalt accent.
- **Moments:** the hero's sprint review panel (what clients see every two weeks) and the code card in Services. Chrome stays quiet around them.
- **Signature:** numbered mono section labels (`01 — Services`), like reference numbers on a drawing sheet. Use them only on section headers.

## Tokens

All tokens live in `src/index.css` under `@theme` and are used as Tailwind classes (`bg-paper`, `text-ink-2`, `border-line`…).

| Token | Value | Use |
|---|---|---|
| `paper` | `#f6f7f9` | Page background |
| `surface` | `#ffffff` | Cards, alternating sections |
| `raised` | `#eef0f4` | Inputs, inner panels, active nav item |
| `ink` | `#111827` | Primary text, primary buttons |
| `ink-2` | `#4b5565` | Secondary text, body copy |
| `ink-3` | `#667085` | Muted: meta, captions, icons only |
| `line` / `line-strong` | ink at 8% / 14% | Hairlines and control borders |
| `accent` | `#1f4fd1` | Section index numbers, links, the contact submit button, one highlight per component |
| `positive`, `caution`, `negative` | `#16a34a`, `#b45309`, `#dc2626` | Status only, with `-soft` backgrounds |

No hue-to-hue gradients, gradient text, glows or coloured shadows.

## Type

- **Inter** for everything; **JetBrains Mono** for section labels, meta and code.
- Weights 400 and 500 only (600 is loaded but reserved).
- Sentence case everywhere; no uppercase tracked labels.
- Hero 40/56px, section titles 32/40px, card titles 20px, body 15–17px, meta 12px.
- Negative tracking only on text 20px and up. Numbers use `.tabular`.

## Layout and spacing

- 4px grid. Container `max-w-[1200px] px-6 md:px-8` (`Container` in `src/components/ui.tsx`).
- Sections `py-24 md:py-32`, alternating `paper` and `surface` backgrounds with a hairline between.
- Two-column sections use `grid-cols-1 lg:grid-cols-[...]`. Always set `grid-cols-1` on mobile so long content can't widen the page.
- Cards: `rounded-2xl` (16), `p-6`, `border-line`, `shadow-card`. Inner panels `rounded-xl` (12). Controls `rounded-lg` (8).

## Components (`src/components/ui.tsx`)

- `SectionHeader` / `SectionLabel`: the numbered label, title and intro.
- `Button`: `primary` (ink fill) or `secondary` (surface + hairline), `md` 48px or `sm` 36px tall.
- `Card`: the plain raised card.

## Icons

lucide-react, 16–20px, stroke 1.5, coloured with `text-ink-3` or `text-ink-2`. Tool logos are self-hosted in `public/assets/stack/` and shown in greyscale.

## Motion

- One easing curve (`ease-out` = `cubic-bezier(0.22, 1, 0.36, 1)`).
- Hover and press: 150ms colour or background changes, press scales to 0.98.
- One entrance on load (`animate-enter` on the hero). No looping or scroll-triggered animation.
- Transition named properties only, never `transition-all`, width or height.

## Pages and SEO

- `/` and `/privacy-policy` are prerendered at build time (`src/main.tsx`).
- Per-page title, description, canonical URL and JSON-LD come from `src/seo.ts`. FAQ text lives in `src/content.ts` and feeds both the page and the FAQ structured data.
