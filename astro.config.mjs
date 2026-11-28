// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { site } from './src/site.config.ts';

export default defineConfig({
  site: site.url,
  trailingSlash: 'always',
  integrations: [mdx(), sitemap()],
  // Inline the (small) stylesheet so the first paint doesn't wait on a CSS request.
  build: { inlineStylesheets: 'always' },
});
