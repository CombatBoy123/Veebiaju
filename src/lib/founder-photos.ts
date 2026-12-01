import type { ImageMetadata } from 'astro';

/**
 * Asutajate fotod kaustast src/assets/founders/.
 * Võti on failinimi ilma laiendita (site.et.ts → founders.people[].photo), nii et sisu ei sõltu komponendist.
 */
const photos = import.meta.glob<{ default: ImageMetadata }>('../assets/founders/*.{png,jpg,jpeg,webp}', {
  eager: true,
});

export function founderPhoto(key: string): ImageMetadata {
  const match = Object.entries(photos).find(([path]) => path.includes(`/founders/${key}.`));
  if (!match) {
    throw new Error(`Asutaja foto puudub: src/assets/founders/${key}.*`);
  }
  return match[1].default;
}
