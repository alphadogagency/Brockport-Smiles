import pagesData from '../data/pages.json';
import postsData from '../data/posts.json';
import { PHONE_DISPLAY, PHONE_HREF } from '../data/site';
import { describeImages, videoAlt } from '../data/alt-text';
import { addedPages } from '../data/added-pages';

export type LegacyPage = { path: string; title: string; description: string; robots: string; h1: string; html: string; words: number; hasForm?: boolean; after?: string };
export type Post = { path: string; year: string; heading: string; metaTitle: string; date: string; iso: string; image: string | null; html: string; excerpt: string; words: number };

export const pages = { ...(pagesData as unknown as Record<string, LegacyPage>), ...addedPages };
export const posts = postsData as unknown as Post[];

const formSlot = `<div class="form-slot"><h2>Prefer To Talk It Through?</h2><p>Call our team and we will find a time that works for you. Our secure online request form is being connected to this page.</p><a class="button" href="${PHONE_HREF}">Call ${PHONE_DISPLAY}</a></div>`;

/** Turn the stored embed, form and table markers into their finished markup. */
export function enhance(html: string): string {
  return describeImages(html)
    .replace(/<div class="embed embed-video" data-video="([\w-]+)">(<a [^>]*>.*?<\/a>)<\/div>/g, (_m, id, link) =>
      `<div class="embed embed-video" data-video="${id}"><div class="embed-facade"><img src="/images/video/${id}.jpg" alt="${videoAlt(id)}" width="480" height="360" loading="lazy" decoding="async" /><button type="button" class="embed-load">Play Video</button>${link}</div></div>`)
    .replace(/<div class="embed embed-map" data-embed-src="([^"]+)">(<a [^>]*>.*?<\/a>)<\/div>/g, (_m, src, link) =>
      `<div class="embed embed-map" data-embed-src="${src}"><div class="embed-facade"><button type="button" class="embed-load">Show The Map</button>${link}</div></div>`)
    .replace(/<div class="embed embed-social" data-embed-src="([^"]+)">(<a [^>]*>.*?<\/a>)<\/div>/g, (_m, src, link) =>
      `<div class="embed embed-social" data-embed-src="${src}"><div class="embed-facade"><button type="button" class="embed-load">Show It Here</button>${link}</div></div>`)
    .replace(/<div data-form="1"><\/div>/g, formSlot)
    .replace(/<table>/g, '<div class="table-scroll"><table>').replace(/<\/table>/g, '</table></div>');
}

export const formatDate = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

/**
 * Layout-only rearrangement of carried-over content. Wording, links and images are untouched;
 * elements are grouped so the page templates can lay them out with intent.
 */
export function arrange(html: string, path: string): string {
  let out = html;
  // The careers page opens with the labels of the old site's tab buttons run together; they are controls, not copy.
  if (path === '/careers/') out = out.replace(/^\s*<p>\s*What It's Like[\s\S]*?<\/p>/, '');
  // A paragraph followed by a paragraph that holds only a linked image becomes a text-and-image row.
  let row = 0;
  out = out.replace(/(<p>(?:(?!<\/p>)[\s\S])*<\/p>)\s*<p>\s*(<a [^>]*>\s*<img [^>]*\/>\s*<\/a>)\s*<\/p>/g, (_m, text, media) =>
    `<div class="media-row${row++ % 2 ? ' is-flipped' : ''}"><div class="media-row-copy">${text}</div><figure>${media}</figure></div>`);
  // Runs of image-then-heading pairs (old landing pages) become a grid of blocks.
  out = out.replace(/(?:<figure><img [^>]*\/><\/figure>\s*<h3>(?:(?!<\/h3>)[\s\S])*<\/h3>\s*){2,}/g, run =>
    `<div class="block-grid">${run.replace(/(<figure><img [^>]*\/><\/figure>)\s*(<h3>(?:(?!<\/h3>)[\s\S])*<\/h3>)/g, '<div class="block">$1$2</div>')}</div>`);
  // Small source images sit beside the text instead of alone on a wide line.
  out = out.replace(/<figure>(<img [^>]*?width="(\d+)"[^>]*\/>)<\/figure>/g, (m, img, width) =>
    m.includes('block') ? m : `<figure class="${Number(width) <= 560 ? 'fig-small' : 'fig-wide'}">${img}</figure>`);
  out = out.replace(/<div class="block"><figure class="fig-(?:small|wide)">/g, '<div class="block"><figure>');
  if (path === '/our-technology/') {
    const items = [...out.matchAll(/<h2>((?:(?!<\/h2>)[\s\S])*)<\/h2>((?:(?!<h2>)[\s\S])*)/g)];
    if (items.length) out = `<div class="tech-grid">${items.map(([, heading, body]) => `<section><h2>${heading}</h2>${body}</section>`).join('')}</div>`;
  }
  if (path === '/opportunities/') {
    // Each position was a click-to-open panel on the current site. Restore that behavior with native disclosure.
    const marker = /<p>\s*([^<]*?)\s*\(Click for Description\)\s*<\/p>/g;
    const first = out.search(marker);
    if (first > -1) {
      const head = out.slice(0, first);
      const jobs = out.slice(first).split(/(?=<p>\s*[^<]*?\s*\(Click for Description\)\s*<\/p>)/).filter(Boolean);
      out = head + '<div class="job-list">' + jobs.map(job => job.replace(/^<p>\s*([^<]*?)\s*\(Click for Description\)\s*<\/p>/, '<details class="job"><summary><h3>$1</h3><span class="faq-mark" aria-hidden="true"></span></summary><div class="job-body">') + '</div></details>').join('') + '</div>';
    }
  }
  return out;
}
