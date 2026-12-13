/**
 * Media page (videos, social media work).
 *
 * The page and its navigation link are generated ONLY when this list is not empty.
 * Add real items here later, e.g.:
 *   { id: 'reel-1', date: '2024', url: 'https://…', title: { de: '…', en: '…', ru: '…', uk: '…' },
 *     text: { de: '…', en: '…', ru: '…', uk: '…' } }
 * Put poster images into src/assets/media/ and reference them with `poster`.
 */
import type { Lang } from '../i18n';

export interface MediaItem {
  id: string;
  date: string;
  url: string;
  title: Record<Lang, string>;
  text: Record<Lang, string>;
  poster?: ImageMetadata;
}

export const MEDIA: MediaItem[] = [];
