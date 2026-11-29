import data from './data/site.json' with { type: 'json' };

// The site's name, author and links live in src/data/site.json, which Pages CMS edits.
// Pages CMS leaves out empty fields, so optional ones need a fallback here.
interface Settings {
  name: string;
  author: string;
  description: string;
  portfolio: string;
  newsletterName: string;
  newsletterAction?: string;
}
const settings: Settings = data;

export const site = {
  name: settings.name,
  author: settings.author,
  description: settings.description,
  // Used for canonical URLs, share tags, RSS and the sitemap.
  url: 'https://telltale.blog',
  portfolio: settings.portfolio,
  newsletter: {
    name: settings.newsletterName,
    // Substack or Buttondown form URL, set later.
    action: settings.newsletterAction ?? '',
  },
  wordsPerMinute: 230,
  noteWordLimit: 300,
} as const;
