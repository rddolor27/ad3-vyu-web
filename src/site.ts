export const SITE_NAME = 'ad3-vyu'

export const PRODUCT_PHRASE =
	'an Android device viewer and test runner for Windows'

export const DESCRIPTION =
	'ad3-vyu is a free, open-source and lightweight desktop app for Windows, macOS and Linux, built with Rust, for developers and QA testers who test on many screens at once: Android phones, tablets, point-of-sale (POS) terminals, kiosks, rugged handhelds and emulators, plus web apps in desktop browsers. Every device gets a live, clickable mirror with its second screen, logcat, files and a terminal, and the same window runs Maestro flows and Playwright tests. It is friendly to AI agents.'

export const REPO_URL = 'https://github.com/rddolor27/ad3-vyu'
export const RELEASES_URL = `${REPO_URL}/releases`
export const LATEST_RELEASE_URL = `${REPO_URL}/releases/latest`
export const NOTICES_URL = `${REPO_URL}/blob/main/THIRD-PARTY-NOTICES.txt`
export const LICENSE_URL = 'https://www.apache.org/licenses/LICENSE-2.0'

export const AUTHOR = {
	name: 'rddolor27',
	url: 'https://github.com/rddolor27',
}

export const OPERATING_SYSTEMS = 'Windows 10, Windows 11, macOS, Linux'

/** Resolves a site path against the configured base, e.g. `docs/` → `/ad3-vyu-web/docs/`. */
export const withBase = (path: string): string => {
	const base = import.meta.env.BASE_URL.replace(/\/+$/, '')
	const clean = path.replace(/^\/+/, '')
	return `${base}/${clean}`
}

/** The absolute URL of a site path, for canonical links, Open Graph and JSON-LD. */
export const absoluteUrl = (path: string, site: URL | undefined): string =>
	new URL(withBase(path), site ?? 'https://rddolor27.github.io').href

/** The site's main address. Every copy, GitHub Pages included, names it as canonical. */
export const CANONICAL_ORIGIN = 'https://ad3-vyu.com'

/** The address search engines should index for a site path, whichever host serves this build. */
export const canonicalUrl = (path: string): string =>
	new URL(path.replace(/^\/+/, ''), `${CANONICAL_ORIGIN}/`).href
