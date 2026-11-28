# Prompts to paste into Claude Code, one at a time

Wait for each step to finish, open `npm run dev` in your browser, check it, then send the next.
If something looks off, describe what you see before moving on.

## 1. Scaffold

Read CLAUDE.md and docs/BRIEF.md. Set up the Astro project in this folder as described: content
collections with the schemas in §3, the four placeholder posts, tokens.css from §4, self-hosted
fonts, Base layout, Header and Footer. Add a temporary index page that lists all posts as plain
links. Run the build and show me the file tree when done.

## 2. Essay page

Build /essays/[slug]/ to match docs/design/essay.dc.html: header block, cover, Contents (from H2s),
reading text, footnotes as a Notes list, the Method component, the signup card after the notes,
and Keep reading. Then add the ProgressRail exactly as BRIEF §6 says. Check it at 1440px and
375px.

## 3. Note page

Build /notes/[slug]/ to match docs/design/note.dc.html, with older/newer links at the bottom.
Add the build warning for notes over 300 words.

## 4. Home page

Replace the temporary index with the home page from docs/design/home.dc.html: intro, the filter,
PostRow list with thumbnails, SignupCard after the 3rd row, About and Elsewhere, footer. The filter
must degrade without JavaScript (BRIEF §6).

## 5. Theme, SEO, feeds

Add the theme toggle with no flash on load, the RSS feed, sitemap, meta and Open Graph tags, the
default OG image and a 404 page. Then go through the "Done means" checklist in BRIEF §8 and tell
me which items pass and which don't.

## 6. Deploy

Initialise git, commit, and walk me through creating a GitHub repo and deploying to Vercel. Don't
push until I say so.
