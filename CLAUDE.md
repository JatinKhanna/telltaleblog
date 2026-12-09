# Glance Time — project rules

Personal blog by Jatin Khanna about in-vehicle UX, design systems and living with vehicles in India.
"Glance Time" is a working name. Keep it in ONE place (`src/data/site.json`, read through
`src/site.config.ts`) so it can change.

Read `docs/BRIEF.md` before starting any task. The visual reference is in `docs/design/`
(`home.dc.html`, `essay.dc.html`, `note.dc.html`). Those files use a design-tool template
syntax (`{{ }}`, `<sc-for>`, `<sc-if>`, `<x-dc>`): copy their layout, spacing, type and colours,
not their syntax. Their layout and spacing still apply, but the colours and fonts have since
changed: `docs/BRIEF.md` §4 and `src/styles/tokens.css` are the source of truth for both.

## Stack

- Astro (latest stable), static output, TypeScript strict.
- Content in Markdown/MDX via Astro content collections: `src/content/essays/`, `src/content/notes/`.
- Editing: Pages CMS (hosted, app.pagescms.org), set up by `.pages.yml`. It commits straight to GitHub,
  so pull before working locally. When a content field changes in `src/content.config.ts` or
  `src/data/site.json`, change `.pages.yml` too. Home page text is in `src/content/pages/home.json`;
  uploaded images go in `src/media/` and are written as `../../media/…`.
- Plain CSS with custom properties in `src/styles/tokens.css`. No Tailwind, no UI library.
- Fonts self-hosted with @fontsource-variable, Latin subset only. Hanken Grotesk for UI text and small
  labels (9 Dec 2026; was Archivo). Heading font, reading font and text size are chosen in Pages CMS from the list in
  `src/fonts.ts`; keep that list in step with `.pages.yml`. Defaults: Archivo at 120% width, Lora, 16px; site.json currently picks Hanken Grotesk, Newsreader, 18px.
  "Google Font" and "Uploaded font" (`src/custom-fonts.ts`, files in `src/font-files/`) use Astro's fonts.
  No monospace font.
- Integrations: @astrojs/mdx, @astrojs/rss, @astrojs/sitemap. Add nothing else without asking.
- Deploy target: Vercel (static).

## Rules

- Ship zero JavaScript by default. Only five things may run client-side, each a small inline
  script or island: the theme toggle, the essay reading-progress bar, the Essays/Notes filter, and
  the favicon tell-tale (blinks amber after 5 minutes in a background tab; added 4 Dec 2026), and closing
  the menu after a link is chosen (the menu itself is a native popover; added 9 Dec 2026).
- Every page must work at 360px wide with no horizontal scroll.
- Accessibility: real `<a>`, `<button>`, `<label>`; visible focus styles; text contrast at least
  4.5:1 in both themes; respect `prefers-reduced-motion`; icon-only buttons get `aria-label`.
- Motion lives in `src/styles/motion.css` (CSS only, no library), on the portfolio's easing curve. Use
  `data-enter` for the opening and `data-reveal` for scrolling.
- Never invent content. Sample posts use bracketed placeholders like `[Opening paragraph]`.
- No emoji, gradients or drop shadows. Corners are square: the `--radius-*` tokens are all 0 (9 Dec 2026). Only the day/night button is round.
- Keep components small and in `src/components/`. One layout: `src/layouts/Base.astro`.
- Run `npm run build` after every change and fix all errors and warnings before saying you're done.
- Don't commit or push unless asked.

## Commands

- `npm run dev` — local server
- `npm run build` — production build (must pass)
- `npm run preview` — serve the build
