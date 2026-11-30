// Fonts beyond the presets: a Google Font by name, or files uploaded in Pages CMS to src/font-files/.
// Read by astro.config.mjs. Either way the files are served from this site, never from Google.
// A choice that can't be used is skipped with a warning, and src/fonts.ts falls back to the default.
import { existsSync, openSync, readSync, closeSync } from 'node:fs';
import { basename } from 'node:path';
import type { AstroUserConfig } from 'astro';
import { fontProviders } from 'astro/config';
import { site, GOOGLE, UPLOADED, customVariable, type FontSlot } from './site.config.ts';

const warn = (message: string) => console.warn(`\x1b[33m[fonts] ${message}\x1b[0m`);

/** The path Astro reads the file from, if it exists and really is a font. */
function fontFile(value: string | null | undefined, slot: FontSlot): string | undefined {
  if (!value) return;
  const path = `./src/font-files/${basename(value)}`;
  if (!existsSync(path)) {
    warn(`${slot} font file "${path}" was not found.`);
    return;
  }
  const start = Buffer.alloc(4);
  const file = openSync(path, 'r');
  readSync(file, start, 0, 4, 0);
  closeSync(file);
  const signature = start.toString('latin1');
  if (!['wOF2', 'wOFF', 'OTTO', 'true', '\x00\x01\x00\x00'].includes(signature)) {
    warn(`${slot} font file "${path}" is not a WOFF2, WOFF, TTF or OTF font.`);
    return;
  }
  return path;
}

function customFamily(slot: FontSlot) {
  const choice = site.fonts[slot];
  const shared = { cssVariable: customVariable(slot), fallbacks: [], optimizedFallbacks: false };

  if (choice.preset === GOOGLE) {
    const name = (choice.google ?? '').trim().replace(/\s+/g, ' ');
    if (!/^[A-Za-z0-9 ]+$/.test(name)) {
      warn(`${slot} font is set to "${GOOGLE}" but the name "${name}" can't be used.`);
      return [];
    }
    return [
      {
        ...shared,
        name,
        provider: fontProviders.google(),
        weights: ['400', '500', '600', '700'] as [string, ...string[]],
        subsets: ['latin'] as [string, ...string[]],
      },
    ];
  }

  if (choice.preset === UPLOADED) {
    const regular = fontFile(choice.file, slot);
    if (!regular) {
      warn(`${slot} font is set to "${UPLOADED}" but there is no usable file.`);
      return [];
    }
    const italic = fontFile(choice.italicFile, slot);
    const bold = fontFile(choice.boldFile, slot);
    type Variant = { src: [string]; style: 'normal' | 'italic' };
    const variants: [Variant, ...Variant[]] = [{ src: [regular], style: 'normal' }];
    if (italic) variants.push({ src: [italic], style: 'italic' });
    if (bold) variants.push({ src: [bold], style: 'normal' });
    // Weights are read from the files.
    return [{ ...shared, name: `Uploaded ${slot}`, provider: fontProviders.local(), options: { variants } }];
  }

  return [];
}

// Astro's type expects every family to share one provider's options, so the mix needs a cast.
export const customFamilies = [...customFamily('heading'), ...customFamily('reading')] as NonNullable<
  AstroUserConfig['fonts']
>;
