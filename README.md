# Brockport Smiles

Initial Astro homepage for design review. Supporting links retain the current website's exact destination URLs. This is not a completed site migration.

Use Node 24 (see `.node-version`).

```sh
npm ci
npm run dev
npm run build
npm run preview
```

Static build output: `dist/`. Compatible with Cloudflare Pages. No hosting adapter, API credentials, tracking scripts or live form submission code are required for this homepage.

The preview deliberately includes `noindex, nofollow`, a blocking `robots.txt`, and an `X-Robots-Tag` header. Remove these only as part of an authorized production launch after all pages, metadata, canonicals, redirects and the final sitemap are reviewed. Do not publish this homepage alone over the existing site or redirect all legacy pages to `/`.

The logo and photographs are supplied client assets. Newsreader and Manrope are self-hosted via Fontsource under their included OFL licenses.

Private source material, SEO inventory, review images, design records and the self-contained offline preview are kept in the ignored `docs/` folder. Project and shared-agency instructions are also excluded from the public repository.

Astro 7 runs its development server in the background. Stop the project server after local review:

```sh
npx astro dev stop
```
