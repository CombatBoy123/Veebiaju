/** robots.txt — saidikaardi aadress tuleb site.et.ts-i domeenist (üks allikas). */
import type { APIRoute } from 'astro';
import { site } from '../content/site.et';

export const GET: APIRoute = () =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap-index.xml', site.url).href}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
