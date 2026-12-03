import { defineConfig, envField } from 'astro/config';
import netlify from '@astrojs/netlify';
import sitemap from '@astrojs/sitemap';
import { site } from './src/content/site.et';

export default defineConfig({
  // Domeen tuleb failist src/content/site.et.ts (seal TODO(asutaja)).
  site: site.url,
  // Netlify: lehed on staatilised, ainult /api/lead jookseb serverifunktsioonina.
  // Pildid optimeeritakse buildi ajal (AVIF/WebP), mitte Netlify pildi-CDN-is.
  adapter: netlify({ imageCDN: false }),
  integrations: [
    sitemap({
      // Tänuleht ja 404 on noindex ega kuulu saidikaarti.
      filter: (page) => !/\/(aitah|404)\/?$/.test(page),
    }),
  ],
  env: {
    schema: {
      LEAD_WEBHOOK_URL: envField.string({ context: 'server', access: 'secret', optional: true }),
      PUBLIC_GA4_ID: envField.string({ context: 'client', access: 'public', optional: true }),
      PUBLIC_CLARITY_ID: envField.string({ context: 'client', access: 'public', optional: true }),
    },
  },
  vite: {
    server: {
      // my-clone/ on eraldi tööriist, mitte selle saidi osa.
      watch: { ignored: ['**/my-clone/**'] },
    },
  },
});
