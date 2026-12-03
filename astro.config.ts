import { defineConfig, envField } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import { site } from './src/content/site.et';

export default defineConfig({
  // Domeen tuleb failist src/content/site.et.ts (seal TODO(asutaja)).
  site: site.url,
  // Cloudflare Workers (veebiaju.ee): lehed on staatilised, ainult /api/lead jookseb Workeris.
  // Pildid optimeeritakse buildi ajal (AVIF/WebP), mitte Cloudflare Images'is (IMAGES-sidumist pole vaja).
  adapter: cloudflare({ imageService: 'compile' }),
  // B2B-leht on nüüd avaleht; vanad /b2b lingid suunatakse püsivalt (301) ümber.
  redirects: {
    '/b2b': '/',
    '/b2b/aitah': '/aitah',
  },
  integrations: [
    sitemap({
      // Tänuleht ja 404 on noindex ega kuulu saidikaarti.
      filter: (page) => !/\/(aitah|404)\/?$/.test(page),
    }),
  ],
  env: {
    schema: {
      LEAD_WEBHOOK_URL: envField.string({ context: 'server', access: 'secret', optional: true }),
      // Google Tag Manageri konteiner; laaditakse kohe <head>-is vaikimisi keelatud nõusolekuga (components/GoogleTag.astro).
      PUBLIC_GTM_ID: envField.string({ context: 'client', access: 'public', optional: true }),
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
