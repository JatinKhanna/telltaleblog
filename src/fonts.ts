// The preset fonts Pages CMS can choose from, plus any custom ones (see src/custom-fonts.ts). Self-hosted, Latin subset only (the site is in English).
// A page only loads the files it uses. Keep the names in step with the dropdowns in .pages.yml.
import archivo from '@fontsource-variable/archivo/files/archivo-latin-standard-normal.woff2?url';
import archivoItalic from '@fontsource-variable/archivo/files/archivo-latin-standard-italic.woff2?url';
import bricolage from '@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-opsz-normal.woff2?url';
import hanken from '@fontsource-variable/hanken-grotesk/files/hanken-grotesk-latin-wght-normal.woff2?url';
import hankenItalic from '@fontsource-variable/hanken-grotesk/files/hanken-grotesk-latin-wght-italic.woff2?url';
import literata from '@fontsource-variable/literata/files/literata-latin-wght-normal.woff2?url';
import literataItalic from '@fontsource-variable/literata/files/literata-latin-wght-italic.woff2?url';
import lora from '@fontsource-variable/lora/files/lora-latin-wght-normal.woff2?url';
import loraItalic from '@fontsource-variable/lora/files/lora-latin-wght-italic.woff2?url';
import newsreader from '@fontsource-variable/newsreader/files/newsreader-latin-wght-normal.woff2?url';
import newsreaderItalic from '@fontsource-variable/newsreader/files/newsreader-latin-wght-italic.woff2?url';
import sourceSerif from '@fontsource-variable/source-serif-4/files/source-serif-4-latin-wght-normal.woff2?url';
import sourceSerifItalic from '@fontsource-variable/source-serif-4/files/source-serif-4-latin-wght-italic.woff2?url';
import { fontData } from 'astro:assets';
import { site, GOOGLE, UPLOADED, customVariable, type FontSlot } from './site.config';

interface Family {
  css: string;
  fallback: string;
  normal: string;
  italic?: string;
  weight: string;
  stretch?: string;
  /** Set for custom fonts, which can come as several files. */
  faces?: string;
}

const sans = "-apple-system, 'Segoe UI', sans-serif";
const serif = 'Georgia, serif';

const families = {
  archivo: { css: 'Archivo Variable', fallback: sans, normal: archivo, italic: archivoItalic, weight: '100 900', stretch: '62% 125%' },
  bricolage: { css: 'Bricolage Grotesque Variable', fallback: sans, normal: bricolage, weight: '200 800' },
  hanken: { css: 'Hanken Grotesk Variable', fallback: sans, normal: hanken, italic: hankenItalic, weight: '100 900' },
  literata: { css: 'Literata Variable', fallback: serif, normal: literata, italic: literataItalic, weight: '200 900' },
  lora: { css: 'Lora Variable', fallback: serif, normal: lora, italic: loraItalic, weight: '400 700' },
  newsreader: { css: 'Newsreader Variable', fallback: serif, normal: newsreader, italic: newsreaderItalic, weight: '200 800' },
  sourceSerif: { css: 'Source Serif 4 Variable', fallback: serif, normal: sourceSerif, italic: sourceSerifItalic, weight: '200 900' },
} satisfies Record<string, Family>;

interface Heading {
  family: Family;
  stretch: string;
  tracking: string;
}

const headings: Record<string, Heading> = {
  'Archivo Wide': { family: families.archivo, stretch: '120%', tracking: '-0.035em' },
  Archivo: { family: families.archivo, stretch: '100%', tracking: '-0.025em' },
  'Archivo Narrow': { family: families.archivo, stretch: '80%', tracking: '-0.01em' },
  'Bricolage Grotesque': { family: families.bricolage, stretch: '100%', tracking: '-0.025em' },
  'Hanken Grotesk': { family: families.hanken, stretch: '100%', tracking: '-0.025em' },
  Newsreader: { family: families.newsreader, stretch: '100%', tracking: '-0.015em' },
  Lora: { family: families.lora, stretch: '100%', tracking: '-0.015em' },
};

const reading: Record<string, Family> = {
  Lora: families.lora,
  Newsreader: families.newsreader,
  Literata: families.literata,
  'Source Serif 4': families.sourceSerif,
  Archivo: families.archivo,
  'Hanken Grotesk': families.hanken,
};

const sizes: Record<string, number> = { '16': 16, '17': 17, '18': 18, '20': 20 };

/** A missing or unknown choice falls back to the default, so a typo never breaks the build. */
function choose<T>(setting: string, options: Record<string, T>, wanted: string | number | null | undefined, fallback: string): T {
  const key = String(wanted || fallback);
  if (Object.hasOwn(options, key)) return options[key]!;
  console.warn(`\x1b[33m[fonts] ${setting} "${key}" is not a known choice. Using ${fallback}.\x1b[0m`);
  return options[fallback]!;
}

interface CustomFace {
  src: { url: string; format?: string }[];
  weight?: string;
  style?: string;
}

const isCustom = (slot: FontSlot) => site.fonts[slot].preset === GOOGLE || site.fonts[slot].preset === UPLOADED;

/** A Google or uploaded font, if one is chosen and Astro could get it. */
function custom(slot: FontSlot, fallback: string): Family | undefined {
  const { preset, google } = site.fonts[slot];
  if (!isCustom(slot)) return;
  const faces = ((fontData as Record<string, CustomFace[]>)[customVariable(slot)] ?? []).filter((f) => f.src[0]);
  if (!faces.length) {
    console.warn(
      `\x1b[33m[fonts] The ${slot} font (${preset}${preset === GOOGLE ? ` "${google ?? ''}"` : ''}) isn't available. Using the default.\x1b[0m`,
    );
    return;
  }
  const css = `Custom ${slot}`;
  const upright = faces.filter((f) => f.style !== 'italic');
  const wanted = slot === 'heading' ? '500' : '400';
  const first = upright.find((f) => f.weight === wanted) ?? upright[0] ?? faces[0]!;
  return {
    css,
    fallback,
    normal: first.src[0]!.url,
    weight: '400',
    faces: faces
      .map(
        (f) =>
          `@font-face{font-family:'${css}';font-style:${f.style ?? 'normal'};font-display:swap;font-weight:${f.weight ?? '400'};` +
          `src:${f.src.map((s) => `url(${s.url})` + (s.format ? ` format('${s.format}')` : '')).join(',')}}`,
      )
      .join(''),
  };
}

const ownHeading = custom('heading', sans);
const ownReading = custom('reading', serif);
const preset = (slot: FontSlot) => (isCustom(slot) ? undefined : site.fonts[slot].preset);

const heading: Heading = ownHeading
  ? { family: ownHeading, stretch: '100%', tracking: '-0.02em' }
  : choose('headingFont', headings, preset('heading'), 'Archivo Wide');
const text = ownReading ?? choose('readingFont', reading, preset('reading'), 'Lora');
const size = choose('textSize', sizes, site.fonts.size, '16');

const latin =
  'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD';

// Hanken Grotesk always loads: buttons, labels and meta lines use it.
const used: Family[] = [...new Set<Family>([families.hanken, heading.family, text])];

const face = (f: Family, style: string, url: string) =>
  `@font-face{font-family:'${f.css}';font-style:${style};font-display:swap;font-weight:${f.weight};` +
  (f.stretch ? `font-stretch:${f.stretch};` : '') +
  `src:url(${url}) format('woff2-variations');unicode-range:${latin}}`;

/** Font faces, then the choices as tokens. `html:root` outranks the defaults in tokens.css. */
export const fontCss =
  used
    .map((f) => f.faces ?? face(f, 'normal', f.normal) + (f.italic ? face(f, 'italic', f.italic) : ''))
    .join('') +
  `html:root{--font-heading:'${heading.family.css}',${heading.family.fallback};` +
  `--heading-stretch:${heading.stretch};--heading-tracking:${heading.tracking};` +
  `--font-serif:'${text.css}',${text.fallback};--prose-size:${size}px;--dek-size:${size + 2}px}`;

export const fontPreloads = [...new Set(used.map((f) => f.normal))].map((href) => ({
  href,
  type: `font/${href.split('.').pop()}`,
}));
