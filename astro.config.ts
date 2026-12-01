import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { site } from './src/content/site.et';

export default defineConfig({
  // Domeen tuleb failist src/content/site.et.ts (seal TODO(asutaja)).
  site: site.url,
  integrations: [
    sitemap({
      // Tänuleht on noindex ega kuulu saidikaarti.
      filter: (page) => !/\/aitah\/?$/.test(page),
    }),
  ],
  vite: {
    server: {
      // my-clone/ on eraldi tööriist, mitte selle saidi osa.
      watch: { ignored: ['**/my-clone/**'] },
    },
  },
});
