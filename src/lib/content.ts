import pagesData from '../data/pages.json';
import postsData from '../data/posts.json';
import { PHONE_DISPLAY, PHONE_HREF } from '../data/site';

export type LegacyPage = { path: string; title: string; description: string; robots: string; h1: string; html: string; words: number; hasForm?: boolean; after?: string };
export type Post = { path: string; year: string; heading: string; metaTitle: string; date: string; iso: string; image: string | null; html: string; excerpt: string; words: number };

export const pages = pagesData as unknown as Record<string, LegacyPage>;
export const posts = postsData as unknown as Post[];

const formSlot = `<div class="form-slot"><h2>Prefer To Talk It Through?</h2><p>Call our team and we will find a time that works for you. Our secure online request form is being connected to this page.</p><a class="button" href="${PHONE_HREF}">Call ${PHONE_DISPLAY}</a></div>`;

/** Turn the stored embed, form and table markers into their finished markup. */
export function enhance(html: string): string {
  return html
    .replace(/<div class="embed embed-video" data-video="([\w-]+)">(<a [^>]*>.*?<\/a>)<\/div>/g, (_m, id, link) =>
      `<div class="embed embed-video" data-video="${id}"><div class="embed-facade"><img src="/images/video/${id}.jpg" alt="" width="480" height="360" loading="lazy" decoding="async" /><button type="button" class="embed-load">Play Video</button>${link}</div></div>`)
    .replace(/<div class="embed embed-map" data-embed-src="([^"]+)">(<a [^>]*>.*?<\/a>)<\/div>/g, (_m, src, link) =>
      `<div class="embed embed-map" data-embed-src="${src}"><div class="embed-facade"><button type="button" class="embed-load">Show The Map</button>${link}</div></div>`)
    .replace(/<div class="embed embed-social" data-embed-src="([^"]+)">(<a [^>]*>.*?<\/a>)<\/div>/g, (_m, src, link) =>
      `<div class="embed embed-social" data-embed-src="${src}"><div class="embed-facade"><button type="button" class="embed-load">Show It Here</button>${link}</div></div>`)
    .replace(/<div data-form="1"><\/div>/g, formSlot)
    .replace(/<table>/g, '<div class="table-scroll"><table>').replace(/<\/table>/g, '</table></div>');
}

export const formatDate = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
