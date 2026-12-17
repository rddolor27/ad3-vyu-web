# ad3-vyu-web

The website for [ad3-vyu](https://github.com/rddolor27/ad3-vyu): the landing page, the download page and the documentation. Built with [Astro](https://astro.build), [Starlight](https://starlight.astro.build) and React, as a static site for GitHub Pages.

## Develop

Requires Node.js 22.23.4 or newer (CI uses Node 24) and pnpm 10.

```sh
pnpm install
pnpm dev            # http://localhost:4321/ad3-vyu-web/
pnpm build          # static site in dist/
pnpm preview        # serve dist/
pnpm check          # type-check with astro check
pnpm format         # Prettier
pnpm format:check
```

## What gets built

| Path                                                     | What                                                                          |
| -------------------------------------------------------- | ----------------------------------------------------------------------------- |
| `/`                                                      | Landing page: `src/pages/index.astro`                                         |
| `/download/`                                             | Download page, with the latest release read from the GitHub API at build time |
| `/docs/…`, `/agents/`, `/faq/`, `/license/`, `/privacy/` | Starlight pages from `src/content/docs/`                                      |
| `/<page>.md`                                             | Every Starlight page as Markdown: `src/pages/[...slug].md.ts`                 |
| `/llms.txt`, `/llms-full.txt`, `/llms-small.txt`         | For language models, from `starlight-llms-txt`                                |
| `/download.json`                                         | The latest release as JSON                                                    |
| `/robots.txt`                                            | Allows every crawler, AI crawlers included, and points to the sitemap         |
| `/sitemap-index.xml`                                     | The sitemap                                                                   |

Docs link to each other with root paths such as `/docs/install/`. A Markdown plugin in `astro.config.mjs` adds the base path, so the links work under `/ad3-vyu-web/` and on a custom domain. A second one lets inline paths such as `Downloads\ad3-vyu\runs` wrap only after a separator, never at a hyphen; the landing and download pages use `src/components/FilePath.astro` for the same.

Astro caches rendered docs in `node_modules/.astro/data-store.json` and doesn't notice a change inside a plugin's function. After editing one, delete that file before you build. CI always builds without the cache.

## Environment

| Variable                          | Default                                                               | Use                                                                         |
| --------------------------------- | --------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| `SITE_URL`                        | `https://rddolor27.github.io`, or `https://ad3-vyu.com` on Cloudflare | The site's origin, for canonical URLs, the sitemap and Open Graph tags      |
| `BASE_PATH`                       | `/ad3-vyu-web` on `github.io`                                         | The path the site is served under; empty on any other host or on Cloudflare |
| `GITHUB_TOKEN`                    | none                                                                  | Optional token for the release lookup, against API rate limits              |
| `PUBLIC_GOOGLE_SITE_VERIFICATION` | none                                                                  | Google Search Console verification tag                                      |
| `PUBLIC_BING_SITE_VERIFICATION`   | none                                                                  | Bing Webmaster Tools verification tag                                       |

Without a published release, the download page says so and links to GitHub Releases and the build instructions.

## Deploy to GitHub Pages

`.github/workflows/deploy.yml` builds and deploys on every push to `main`, once a day so the download page picks up a new app release, and on demand. The workflow takes `SITE_URL` and `BASE_PATH` from the Pages settings, so a custom domain needs no code change.

1. Push this folder to a GitHub repository. Pages needs a public repository, or GitHub Pro or higher for a private one.
2. In **Settings › Pages**, set **Source** to **GitHub Actions**, not **Deploy from a branch**: that one runs Jekyll on the raw sources, which fails on the `.astro` files.
3. Optional, for search consoles: in **Settings › Secrets and variables › Actions › Variables**, add `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION`.

### Custom domain

1. At the domain registrar, point the domain at GitHub Pages and remove any other `@` records, such as a parking page; they block the HTTPS certificate.
   - Apex (`example.com`): `A` records `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`, plus `AAAA` records `2606:50c0:8000::153` to `2606:50c0:8003::153`.
   - `www`: a `CNAME` record to `rddolor27.github.io`, without the repository name.
2. In **Settings › Pages › Custom domain**, enter the domain and save. The workflow ignores a `CNAME` file, so don't add one.
3. Optional, against takeovers: verify the domain in your account's **Settings › Pages**.
4. Once the certificate is ready, tick **Enforce HTTPS**.
5. Run the **Deploy** workflow again, so the canonical URLs, the sitemap, `robots.txt` and `llms.txt` use the domain.

## Deploy to Cloudflare Workers

`wrangler.jsonc` deploys `dist/` as static assets, without a Worker script. In the Worker's build settings on Cloudflare:

1. Set the **build command** to `pnpm build` and the **deploy command** to `npx wrangler deploy`.
2. Keep the Worker's name the same as `name` in `wrangler.jsonc`.
3. Leave `SITE_URL` and `BASE_PATH` unset: Cloudflare builds use `https://ad3-vyu.com`, served from the root. To change the domain, edit the default in `astro.config.mjs`.

Cloudflare only builds on a push, so the download page doesn't pick up a new app release until the next one.

## Search engines and AI crawlers

- Every copy of the site, GitHub Pages included, names `https://ad3-vyu.com` as canonical, so search engines treat that domain as the main one. It's `CANONICAL_ORIGIN` in `src/site.ts`.
- `robots.txt` and `llms.txt` only count at the root of a host. Under `rddolor27.github.io/ad3-vyu-web/`, crawlers read `rddolor27.github.io/robots.txt` instead. There is none, which allows everything, and `llms.txt` is found through links. A custom domain with an empty `BASE_PATH` puts both at the root.
- **Google Search Console**: on a custom domain, add a Domain property and verify it with the `TXT` record Google gives you at the registrar. Otherwise add a URL-prefix property and choose the HTML tag method: put the tag's `content` value in the `GOOGLE_SITE_VERIFICATION` variable and redeploy. Then submit `sitemap-index.xml` under **Sitemaps**.
- **Bing Webmaster Tools**: import the site from Search Console, or verify with `BING_SITE_VERIFICATION` the same way.

## Screenshots

`src/assets/screens/` holds screenshots of ad3-vyu 0.0.1 at twice the size (2880 px wide), taken with two Android emulators and a small demo Playwright project. When you retake them, show nothing that can't be published: no real data, no private apps. If the app's tab bar moves, update the tour's hotspots in `src/pages/index.astro`.

`public/og.png` (1200×630) is the social preview image.

## License

Apache-2.0. See [LICENSE](LICENSE).
