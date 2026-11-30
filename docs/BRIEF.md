# Build brief — Glance Time

## 1. What this site is

A standalone blog with two kinds of post:

| | Essay | Note |
|---|---|---|
| Length | 1,500–3,000 words | Under 300 words |
| Structure | Headings, contents, footnotes, optional method block | No headings |
| Images | Cover + figures | One optional image |
| Page extras | Reading-progress bar, contents, signup at the end | None |

The site does not link to the author's portfolio (revised 30 Nov 2026).

## 2. Pages

| Route | Source | Design reference |
|---|---|---|
| `/` | Home: intro + list of all posts + mid-list signup + About + Elsewhere | `docs/design/home.dc.html` |
| `/essays/[slug]/` | Essay page | `docs/design/essay.dc.html` |
| `/notes/[slug]/` | Note page | `docs/design/note.dc.html` |
| `/rss.xml` | RSS feed of both types | — |
| `/404` | Simple not-found page in the same style | — |

## 3. Content model

`src/content.config.ts` — two collections with zod schemas.

Essay frontmatter:
```yaml
title: string            # required
dek: string              # one-line summary, required
date: 2026-12-01         # required
tags: [HMI, Culture]     # optional, free-form
cover: ./cover.jpg       # optional; image used on the essay page
thumbnail: ./thumb.jpg   # optional; 3:2 image for lists. Falls back to cover, then to a plain tile
draft: false             # drafts are excluded from build
```

Note frontmatter: same fields minus `cover`; `image` (optional, one figure).

- Reading time: computed from word count (about 230 words per minute). Never typed by hand.
- Notes over 300 words: print a build warning naming the file.
- Footnotes: standard Markdown footnotes (`[^1]`). Render them as a "Notes" list at the end of the
  essay, styled like the reference.
- Method block: an MDX component `<Method setup="" sample="" counts="" limits="" />`, rendered as
  the label/value list in the reference ("How I measured it").
- Create two placeholder essays and two placeholder notes using bracketed text, so every page has
  something to show. Use these titles:
  - Essay: "The two-second glance: designing a cluster you barely look at" (HMI)
  - Essay: "Tokens for the dark: a night mode for a safety-critical cluster" (Systems)
  - Note: "Making a tell-tale icon pack" (HMI)
  - Note: "What a cheap OBD2 adapter showed me on day one" (HMI)

## 4. Design tokens

Copy these into `src/styles/tokens.css`. Light is the default; dark applies with
`[data-theme="dark"]` on `<html>`, and follows `prefers-color-scheme` when no choice is saved.

| Token | Light | Dark |
|---|---|---|
Palette: orange #FB4F03, yellow #FBCB03, red #FB0333 with their tints and shades, and the
grey ramp #EDEFF0 → #191B1C. (Revised 28 Nov 2026; replaces the original blue palette.)

| Token | Light | Dark |
|---|---|---|
| --bg | #FFFFFF | #191B1C |
| --ink | #191B1C | #EDEFF0 |
| --body (secondary text) | #4A4F52 | #B4BBBF |
| --prose (reading text) | #191B1C | #C2C9CC |
| --muted | #6B7275 | #858D91 |
| --line | #DFE3E5 | #303335 |
| --track (progress bar empty) | #DFE3E5 | #3C4042 |
| --card (tiles, placeholders) | #F6F7F8 | #202324 |
| --panel (latest post; opposite of the page) | #191B1C | #EDEFF0 |
| --link (link text, "Essay" label) | #C53C02 | #FF9A7B |
| --accent (shapes only: logo arc, progress fill, quote rule, focus) | #FB4F03 | #FB4F03 |
| --note ("Note" label) | #BD0224 | #FF7A76 |
| --highlight (text selection, with #191B1C text) | #FBCB03 | #FBCB03 |

#FB4F03 is only 3.4:1 on white, so it is never used for text in light mode.

Type (revised 28 Nov 2026). These are the defaults: heading font, reading font and reading size
can be changed in Pages CMS (30 Nov 2026), from the list in `src/fonts.ts`.
- Headings: Archivo at width 120%, weight 500, letter-spacing -0.035em. H1 essay 42px (34px under
  760px), home hero 46px (34px), note H1 32px (28px), H2 26px. Logo name weight 700.
- UI text (meta lines, buttons, Contents): Archivo at normal width.
- Reading text: Lora, 16px, line-height 1.6, weight 400. Dek 18px.
- Small labels: Archivo at width 87%, letter-spacing 0.01em, 12–13px (header nav, footer, dates in lists).
- Reading column: max-width 680px, centred. Page chrome: max-width 1080px.
- Corners (revised 30 Nov 2026): 24px panels, cards and large images; 14px thumbnails; 10px fields and
  small buttons; fully round filter buttons, theme toggle and About photo. Borders 1px var(--line).

- Home page: the heading (display) font is only for the hero headline, the featured title and the site
  name. Other home headings use the reading font at weight 500. Posts without an image show the logo mark on a tile.

- Home page levels (30 Nov 2026): 1 headline, 2 latest post, 3 post titles, 4 everything else in muted
  text. Orange appears once at rest, on "Latest". Meta lines use `.meta-line` for the dot separators.

## 5. Components

- `Header` — logo mark (gauge SVG from the reference) + "Glance Time", theme toggle (44×44 button, no border,
  sun/moon icon). No navigation links and no divider lines anywhere (revised 30 Nov 2026).
- `Footer` — "© {year} Glance Time · Jatin Khanna", RSS.
- Links under the hero intro (Email, LinkedIn): `links` in `home.json`, edited in Pages CMS.
- `FeaturePost` — the latest post, large, above the list. With an image: image on the left (36%, on top on
  phones), then title, summary and date line; on hover a panel in the image's own hue appears behind it
  (`src/lib/tint.ts` reads the hue at build time). Without: a contrast panel.
  The list holds the rest; the filter shows only when the rest mixes essays
  and notes. Buttons have no borders (30 Nov 2026).
- `PostRow` — home list row: 3:2 thumbnail (160px) | title + dek | type · date · read time, on the right.
  Under 760px: thumbnail 96px left, the meta line under the title.
- `SignupCard` — tinted card, heading "Found something useful so far?", one line, email input +
  Subscribe button. The form posts to `site.config.ts → newsletter.action` (Substack or Buttondown
  URL, set later). On the home page it appears AFTER the 3rd post, never at the top. On essays it
  appears once, after the footnotes, worded "Thanks for reading…".
- `ProgressRail` — essays only (see §6).
- `Contents` — `<details>` closed by default, built from the essay's H2s.
- `KeepReading` — two related posts with 112px thumbnails (most shared tags first, then newest).
- `Method` — MDX component (§3).

## 6. Behaviour

Theme toggle
- Inline script in `<head>` sets `data-theme` before paint (no flash). Saved in localStorage key
  `theme`; wrap storage access in try/catch.

Reading-progress bar (essay page)
- Desktop (over 900px): a 4px × 280px vertical bar sitting 56px left of the reading column,
  `position: sticky; top: 96px`, with the percentage in mono 11px under it. Empty track uses
  --track so it is visible at 0%; fill uses --accent.
- Under 900px: replace it with a 4px horizontal bar stuck to the top of the viewport.
- Progress = how far the article element has scrolled through the viewport, measured from the
  article's `getBoundingClientRect()` on scroll (passive listener, throttled with
  requestAnimationFrame). Don't measure from `window.scrollY` alone.
- `role="progressbar"` with aria-valuenow updated.

Home filter
- Buttons: All / Essays / Notes (aria-pressed). Filtering hides rows client-side; the signup card
  stays after the 3rd visible row (or after the last if fewer).
- Without JavaScript, all posts show and the buttons are hidden.

Motion (30 Nov 2026)
- Taken from the portfolio, in CSS instead of GSAP (`src/styles/motion.css`): opening stagger, blocks
  settling on scroll, growing title rules, arrow nudge, image drift, logo needle sweep, theme curtain,
  sliding filter marker. All of it is off under `prefers-reduced-motion`.

## 7. SEO and sharing

- Per-page `<title>`, meta description (the dek), canonical URL, Open Graph + Twitter tags.
- OG image: the post's cover/thumbnail if present, else a default image in `public/og-default.png`
  (create a simple placeholder).
- Sitemap and RSS linked in `<head>`.

## 8. Done means

- [ ] `npm run build` passes with no warnings (except the >300-word note warning if triggered).
- [ ] All pages match the design references at 1440px and 375px.
- [ ] Light and dark both pass 4.5:1 for text.
- [ ] Progress bar visible at 0% and fills to 100% at the end of the article.
- [ ] Home works with JavaScript disabled.
- [ ] Lighthouse: Performance, Accessibility, Best Practices, SEO all 95+ on the essay page.
