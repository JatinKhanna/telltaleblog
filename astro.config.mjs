// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { customFamilies } from './src/custom-fonts.ts';
import { site } from './src/site.config.ts';

export default defineConfig({
  site: site.url,
  trailingSlash: 'always',
  fonts: customFamilies,
  integrations: [mdx(), sitemap()],
  // Inline the (small) stylesheet so the first paint doesn't wait on a CSS request.
  build: { inlineStylesheets: 'always' },
});
