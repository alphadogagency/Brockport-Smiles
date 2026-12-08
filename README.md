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

## Cloudflare Review Hosting

Repository: https://github.com/alphadogagency/Brockport-Smiles

Review preview: https://brockport-smiles.adalandings.workers.dev/

Cloudflare Workers Builds is connected to `main` in the Info agency account. Pushes to `main` build and update this review address; branch previews are enabled. The existing client domain is not connected to this Worker.

The hosting configuration targets Cloudflare Workers Static Assets. It serves the existing static Astro output and preserves trailing slashes. Unknown paths return 404; they do not fall back to the homepage.

For a Git-connected Worker, use the repository root, branch `main`, Node 24, build command `npm run build`, and deploy command `npx wrangler deploy`. The Worker name is `brockport-smiles`. Connect only the generated workers.dev review address at this stage. Production domain setup is a separate launch step.

Local deployment preparation: run `npm run build`, then `npx wrangler deploy --dry-run`. Once the intended Cloudflare account is verified and review deployment is authorized, `npx wrangler deploy` uploads only `dist/`. The local private source/review records are excluded from Git and the deployed assets.

The preview deliberately includes `noindex, nofollow`, a blocking `robots.txt`, and an `X-Robots-Tag` header. Remove these only as part of an authorized production launch after all pages, metadata, canonicals, redirects and the final sitemap are reviewed. Do not publish this homepage alone over the existing site or redirect all legacy pages to `/`.

The logo and photographs are supplied client assets. Newsreader and Manrope are self-hosted via Fontsource under their included OFL licenses.

Private source material, SEO inventory, review images, design records and the self-contained offline preview are kept in the ignored `docs/` folder. Project and shared-agency instructions are also excluded from the public repository.

Astro 7 runs its development server in the background. Stop the project server after local review:

```sh
npx astro dev stop
```
