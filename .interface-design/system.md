# CritiCo design system (light)

Layout and sections are the original production design; this file records the light theme.

## Colour (src/index.css `:root` and `@theme`)
- Ground `#f6f7f9` (paper), surfaces `#ffffff`, lines `#e4e7ec` / `#d3d8e0`
- Ink `#0d1424`, secondary ink `#344054`, muted `#4b5565`
- Accent from the logo: `#1f6cc2` (bright `#2a8fd4`, deep `#2c44a8`, soft `#e8f1fb`)
- Signal red `#d6142d` (the logo's play triangle): errors only
- OK green `#12a150`: live and done states
- No violet or pink in the page's own design. Third-party logos keep their own colours.

## Pieces (src/components/ui.tsx, src/index.css)
- `.frame` + `.frame-inner`: the double-framed card; lifts 2px on hover
- `.well`: recessed dotted panel that holds a card's visual
- `IconTile` / `.icon-tile`: white tile with a lucide glyph in accent; `accent` for the solid blue tile
- `ToolIcon`: a real brand logo from `public/assets/tools` (fetched with the taste-skill `icons.mjs`; credits in `icons-credits.json`)
- `.btn-primary` / `PrimaryLink`: the one primary button, solid accent, sentence case; `.btn-link` is the quiet secondary action
- `SectionLabel`: the small sentence-case label between two hairlines above a heading
- `useStepLoop`, `useInView`, `usePrefersReducedMotion`: card loops run only on screen and rest on their finished state under reduced motion

## Type
- Inter (variable) and JetBrains Mono 400/500, self-hosted in `public/fonts` (latin only). No Google Fonts request.
- Weights 400 and 500, 600 at most. Sentence case everywhere: no uppercase tracked labels. Headings are solid ink, never gradient text.

## Copy
- Plain words, no hype (seamless, bespoke, unlock…), no exclamation marks, no unverified figures.
- FAQ and case studies live in `src/content.ts`; the FAQ is written into the FAQPage JSON-LD at build time (`vite.config.ts`).
- Case studies are the client's real, live projects with screenshots in `public/assets/work`.

## Motion
No animation library: motion is CSS (`rise-in`, `path-pulse`, `marquee`, `fade-in` in `src/index.css`) plus small state loops. One entrance on load for the hero, no scroll-reveal, no glows or pulsing on things that are not live.

Each Expertise card loops a short story of what the service does (trigger → workflow → actions; code → tests → deploy; a support chat; review → scope → plan; sources → pipeline → warehouse; a slot being picked). The Why-us composer types real client questions, answers with a three-step plan and the tools it uses; visitors can pick a question or type their own, and Send carries it into the contact form.

## Logo
`public/assets/critico-mark.svg` (traced from `critico-mark-source.png`), wordmark `critico-logo.svg`, favicons generated from the mark.
