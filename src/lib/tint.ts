// Finds an image's most colourful hue at build time, for the hover tint on the latest post.
import sharp from 'sharp';
import type { ImageMetadata } from 'astro';

export interface Tint {
  /** OKLCH hue, in degrees. */
  hue: number;
  /** How colourful the image is, from 0 (grey) to 1. */
  strength: number;
}

const linear = (v: number) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);

/** sRGB bytes to the a and b axes of OKLab. */
function oklab(r8: number, g8: number, b8: number): [number, number] {
  const r = linear(r8 / 255);
  const g = linear(g8 / 255);
  const b = linear(b8 / 255);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}

export async function imageTint(image?: ImageMetadata): Promise<Tint | undefined> {
  const path = (image as (ImageMetadata & { fsPath?: string }) | undefined)?.fsPath;
  if (!path) return;
  try {
    const { data } = await sharp(path)
      .resize(64, 64, { fit: 'fill' })
      .flatten({ background: '#ffffff' })
      .toColourspace('srgb')
      .raw()
      .toBuffer({ resolveWithObject: true });

    // Sort pixels into hue slices weighted by colourfulness, so a vivid subject beats a grey background.
    const slices = Array.from({ length: 24 }, () => ({ a: 0, b: 0, weight: 0, n: 0 }));
    for (let i = 0; i + 2 < data.length; i += 3) {
      const [a, b] = oklab(data[i]!, data[i + 1]!, data[i + 2]!);
      const chroma = Math.hypot(a, b);
      const hue = (Math.atan2(b, a) * 180) / Math.PI + 360;
      const slice = slices[Math.floor(hue / 15) % 24]!;
      slice.a += a * chroma;
      slice.b += b * chroma;
      slice.weight += chroma;
      slice.n += 1;
    }
    const top = slices.reduce((best, s) => (s.weight > best.weight ? s : best));
    if (!top.n || top.weight / top.n < 0.005) return; // a grey image has no hue worth using
    return {
      hue: Math.round(((Math.atan2(top.b, top.a) * 180) / Math.PI + 360) % 360),
      strength: Math.round(Math.min(1, top.weight / top.n / 0.14) * 100) / 100,
    };
  } catch (error) {
    console.warn(`\x1b[33m[tint] Could not read colours from ${path}: ${error}\x1b[0m`);
    return;
  }
}
