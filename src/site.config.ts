import data from './data/site.json' with { type: 'json' };

// The site's name, author and newsletter live in src/data/site.json, which Pages CMS edits.
// Pages CMS leaves out empty fields, so optional ones need a fallback here.
interface Settings {
  name: string;
  author: string;
  description: string;
  newsletterName: string;
  newsletterAction?: string;
  headingFont?: string | null;
  headingGoogleFont?: string | null;
  headingFontFile?: string | null;
  readingFont?: string | null;
  readingGoogleFont?: string | null;
  readingFontFile?: string | null;
  readingItalicFile?: string | null;
  readingBoldFile?: string | null;
  textSize?: string | number | null;
}
const settings: Settings = data;

// The two choices in the font dropdowns that aren't presets.
export const GOOGLE = 'Google Font';
export const UPLOADED = 'Uploaded font';
export type FontSlot = 'heading' | 'reading';
export const customVariable = (slot: FontSlot) => `--font-custom-${slot}` as const;

interface FontChoice {
  preset?: string | null;
  google?: string | null;
  file?: string | null;
  italicFile?: string | null;
  boldFile?: string | null;
}
const heading: FontChoice = {
  preset: settings.headingFont,
  google: settings.headingGoogleFont,
  file: settings.headingFontFile,
};
const reading: FontChoice = {
  preset: settings.readingFont,
  google: settings.readingGoogleFont,
  file: settings.readingFontFile,
  italicFile: settings.readingItalicFile,
  boldFile: settings.readingBoldFile,
};

export const site = {
  name: settings.name,
  author: settings.author,
  description: settings.description,
  // Used for canonical URLs, share tags, RSS and the sitemap.
  url: 'https://telltale.blog',
  newsletter: {
    name: settings.newsletterName,
    // Substack or Buttondown form URL, set later.
    action: settings.newsletterAction ?? '',
  },
  // Presets are listed in src/fonts.ts; other fonts are set up in src/custom-fonts.ts.
  fonts: { heading, reading, size: settings.textSize },
  wordsPerMinute: 230,
  noteWordLimit: 300,
} as const;
