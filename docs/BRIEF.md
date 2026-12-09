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
| `/` | Home (9 Dec 2026, after Asterisk's home): cover (latest image from the top of the screen, credit-style link under it, vivid panel in the image's hue with the site name, a glimpse of the newest post (summary, or its opening lines; the signup is in the menu), fixed to the right edge for the whole page on wide screens; header fixed over it), contents in mixed type styles, Coming soon (draft titles); the About text is on /about/ | `docs/design/home.dc.html` (layout superseded) |
| `/about/` | What the blog is about, About me, Elsewhere (text from `home.json`) | — |
| `/writing/` | Every post as a table (Type, Title, Tags, Date) with the Essays/Notes filter | — |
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
| --bg | #FAF8F0 | #181713 |
| --ink | #000000 | #FAF8F0 |
| --body (secondary text) | #404040 | #C9C5B9 |
| --prose (reading text) | #000000 | #E8E5DA |
| --muted | #6B6962 | #9A968B |
| --line | #D7D6CD | #34322B |
| --track (progress bar empty) | #D7D6CD | #3A382F |
| --card (tiles, placeholders) | #F2EFE4 | #211F1A |
| --panel (latest post; opposite of the page) | #000000 | #FAF8F0 |
| --link (link text, "Essay" label) | #C53C02 | #FF9A7B |
| --accent (shapes only: logo arc, progress fill, quote rule, focus) | #FB4F03 | #FB4F03 |
| --note ("Note" label) | #BD0224 | #FF7A76 |
| --highlight (text selection, with #191B1C text) | #FBCB03 | #FBCB03 |
| --headline (essay title, author, dek; large text only) | #E04400 | #FF7A45 |

#FB4F03 is only 3.4:1 on white, so it is never used for text in light mode.

Look (revised 9 Dec 2026, after asteriskmag.com): cream page, black text, orange as the one colour;
Hanken Grotesk for headings and UI, Newsreader for reading at 18px (free stand-ins for Atlas Grotesk
and Noe Text). Essay page: big bold title, author in large italic and dek, all in --headline. Home list
is a table (Type | Title | Tags | Date, MM/YYYY) ruled in black, no thumbnails; stacked under 760px.
Progress: a solid bar down the left edge of the screen (32/24/10px) with ticks at each section.

Type (revised 28 Nov 2026). These are the defaults: heading font, reading font and reading size
can be changed in Pages CMS (30 Nov 2026), from the list in `src/fonts.ts`.
- Headings: Archivo at width 120%, weight 500, letter-spacing -0.035em. H1 essay 42px (34px under
  760px), home hero 46px (34px), note H1 32px (28px), H2 26px. Logo name weight 700.
- UI text (meta lines, buttons, Contents): Archivo at normal width.
- Reading text: Lora, 16px, line-height 1.6, weight 400. Dek 18px.
- Small labels: Archivo at width 87%, letter-spacing 0.01em, 12–13px (header nav, footer, dates in lists).
- Reading column: max-width 680px, centred. Page chrome: max-width 1080px.
- Corners (revised 9 Dec 2026): square everywhere, after Asterisk, except the round day/night button; the `--radius-*` tokens are 0. Borders 1px var(--line).

- Home page: the heading (display) font is only for the hero headline, the featured title and the site
  name. Other home headings use the reading font at weight 500. Posts without an image show the logo mark on a tile.

- Home page levels (30 Nov 2026): 1 headline, 2 latest post, 3 post titles, 4 everything else in muted
  text. Orange appears once at rest, on "Latest". Meta lines use `.meta-line` for the dot separators.

## 5. Components

- `Header` — menu button on the left (`Menu`: a native popover panel from the left with the round day/night button at the top,
  About (/about/) and All writing, and the email signup at the bottom; 9 Dec 2026), logo mark (fuel-pump tell-tale) + site name on the right. Was: theme toggle (44×44 button, no border,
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

Logo and favicon (4 Dec 2026)
- The logo is a fuel-pump tell-tale (`LogoMark`). On hover over the site name it flickers and lights
  amber (`--telltale`, #FFA629). The favicon is the same pump; after 5 minutes in a background tab it
  blinks amber until the reader returns (`FaviconTelltale`), steady amber under reduced motion.

Motion (30 Nov 2026)
- Taken from the portfolio, in CSS instead of GSAP (`src/styles/motion.css`): opening stagger, blocks
  settling on scroll, growing title rules, arrow nudge, image drift, logo tell-tale flicker, theme curtain,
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
