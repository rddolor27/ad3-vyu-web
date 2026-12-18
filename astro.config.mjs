// @ts-check
import { satteri } from '@astrojs/markdown-satteri'
import react from '@astrojs/react'
import starlight from '@astrojs/starlight'
import { defineConfig, envField } from 'astro/config'
import starlightLlmsTxt from 'starlight-llms-txt'

// Cloudflare's build sets WORKERS_CI and serves the site from the root of its own domain.
const onCloudflare = process.env.WORKERS_CI === '1'
// SITE_URL and BASE_PATH come from the Pages workflow; the defaults are the Cloudflare domain and the GitHub Pages project URL.
const site = (
	process.env.SITE_URL ||
	(onCloudflare ? 'https://ad3-vyu.com' : 'https://rddolor27.github.io')
).replace(/\/+$/, '')
// On a custom domain configure-pages gives an empty base_path, and an empty variable may not reach the build at all.
const basePath = (
	process.env.BASE_PATH ||
	(!onCloudflare && new URL(site).hostname.endsWith('.github.io')
		? '/ad3-vyu-web'
		: '')
).replace(/\/+$/, '')
const base = basePath === '' ? '/' : basePath
const root = `${site}${basePath}/`

const page = (/** @type {string} */ path) => `${root}${path}`

// Docs link with root paths such as /docs/install/; this adds the base path the site is served under.
const baseLinks = {
	name: 'ad3-base-links',
	element: {
		filter: ['a'],
		visit(/** @type {any} */ node, /** @type {any} */ ctx) {
			const href = node.properties?.href
			if (
				basePath &&
				typeof href === 'string' &&
				href.startsWith('/') &&
				!href.startsWith('//') &&
				!href.startsWith(`${basePath}/`)
			) {
				ctx.setProperty(node, 'href', `${basePath}${href}`)
			}
		},
	},
}

// Inline paths (Windows or device) wrap only after a separator, the same as FilePath.astro on the custom pages.
const pathBreaks = {
	name: 'ad3-path-breaks',
	element: {
		filter: ['code'],
		visit(/** @type {any} */ node, /** @type {any} */ ctx) {
			const parent = ctx.parent(node)
			if (parent?.type === 'element' && parent.tagName === 'pre') return
			const text = /** @type {string} */ (ctx.textContent(node))
			if (/\s/.test(text) || text.includes('://')) return
			const separator = text.includes('\\')
				? '\\'
				: text.startsWith('/')
					? '/'
					: null
			if (!separator) return
			/** @type {any[]} */
			const children = []
			text.split(separator).forEach((segment, index, segments) => {
				if (index > 0) {
					children.push({ type: 'text', value: separator })
					if (segments[index - 1]) {
						children.push({
							type: 'element',
							tagName: 'wbr',
							properties: {},
							children: [],
						})
					}
				}
				if (segment) {
					children.push({
						type: 'element',
						tagName: 'span',
						properties: {},
						children: [{ type: 'text', value: segment }],
					})
				}
			})
			ctx.setProperty(node, 'className', ['path'])
			ctx.setField(node, 'children', children)
		},
	},
}

const details = `ad3-vyu is a desktop app for Windows 10 and 11, macOS (Apple silicon and Intel) and Linux (x64 and ARM64). It is not a web service, an Android app or a library. It uses the adb server that is already running on the PC (127.0.0.1:5037), the same one Android Studio uses, and mirrors screens with scrcpy-server 5.0.1. It does not change device settings unless the user asks for it.

Every documentation page is also available as Markdown at the same address with \`.md\` instead of the trailing slash:

- [Install](${page('docs/install.md')}): requirements, download, first run
- [Connect a device](${page('docs/connect-a-device.md')}): USB debugging and device states
- [Mirror and control a device](${page('docs/mirror.md')})
- [Second screens](${page('docs/customer-screen.md')}): second (presentation) displays, such as a POS terminal's customer display, view-only
- [All devices](${page('docs/all-devices.md')}): every device as a tile on one board
- [Logcat](${page('docs/logcat.md')})
- [Terminal linked to a device](${page('docs/terminal.md')}): \`ANDROID_SERIAL\` and the SDK's adb on \`PATH\`
- [Run Maestro flows](${page('docs/maestro.md')})
- [Run Playwright web tests](${page('docs/web-tests.md')})
- [Files and folders](${page('docs/files-and-folders.md')}): where config, logs, captures and runs are saved
- [For AI agents](${page('agents.md')}): facts, paths and rules for agents working next to ad3-vyu
- [Latest release as JSON](${page('download.json')})`

// https://astro.build/config
export default defineConfig({
	site,
	base,
	trailingSlash: 'always',
	markdown: {
		processor: satteri({ hastPlugins: [baseLinks, pathBreaks] }),
	},
	env: {
		schema: {
			GITHUB_TOKEN: envField.string({
				context: 'server',
				access: 'secret',
				optional: true,
			}),
			PUBLIC_GOOGLE_SITE_VERIFICATION: envField.string({
				context: 'server',
				access: 'public',
				optional: true,
			}),
			PUBLIC_BING_SITE_VERIFICATION: envField.string({
				context: 'server',
				access: 'public',
				optional: true,
			}),
		},
	},
	integrations: [
		starlight({
			title: 'ad3-vyu',
			description:
				'ad3-vyu is a free, open-source and lightweight desktop app for Windows, macOS and Linux, built with Rust, for developers and QA testers who test on many screens at once: Android phones, tablets, point-of-sale (POS) terminals, kiosks, rugged handhelds and emulators, plus web apps in desktop browsers. Every device gets a live, clickable mirror with its second screen, logcat, files and a terminal, and the same window runs Maestro flows and Playwright tests. It is friendly to AI agents.',
			logo: {
				dark: './src/assets/brand/lockup-on-dark.svg',
				light: './src/assets/brand/lockup-on-light.svg',
				alt: 'ad3-vyu',
				replacesTitle: true,
			},
			favicon: '/favicon.svg',
			titleDelimiter: '·',
			social: [
				{
					icon: 'github',
					label: 'GitHub',
					href: 'https://github.com/rddolor27/ad3-vyu',
				},
			],
			customCss: [
				'@fontsource-variable/quicksand/wght.css',
				'./src/styles/tokens.css',
				'./src/styles/starlight.css',
			],
			components: {
				SocialIcons: './src/components/starlight/SocialIcons.astro',
				Footer: './src/components/starlight/Footer.astro',
			},
			routeMiddleware: './src/route-data.ts',
			credits: false,
			sidebar: [
				{
					label: 'Get started',
					items: [
						{ label: 'Overview', slug: 'docs' },
						'docs/install',
						'docs/connect-a-device',
						'docs/wi-fi',
					],
				},
				{
					label: 'Devices',
					items: [
						'docs/mirror',
						'docs/customer-screen',
						'docs/all-devices',
						'docs/logcat',
						'docs/capture',
						'docs/files',
						'docs/apps',
						'docs/terminal',
						'docs/emulators',
					],
				},
				{
					label: 'Testing',
					items: [
						'docs/maestro',
						'docs/maestro-all-devices',
						'docs/web-tests',
					],
				},
				{
					label: 'Reference',
					items: [
						'docs/keyboard-shortcuts',
						'docs/files-and-folders',
						'docs/device-safety',
						'docs/troubleshooting',
					],
				},
				{
					label: 'About',
					items: ['agents', 'faq', 'license', 'privacy'],
				},
			],
			plugins: [
				starlightLlmsTxt({
					projectName: 'ad3-vyu',
					description:
						'ad3-vyu is a free, open-source (Apache-2.0) and lightweight desktop app for Windows, macOS and Linux, built with Rust and Tauri 2, for testing on many screens at once. It works with any Android device that adb reaches over USB or Wi-Fi, such as phones, tablets, point-of-sale (POS) terminals and their customer displays, kitchen displays, kiosks, signage players, rugged handhelds and emulators, and it tests web apps in desktop browsers. It is for app developers and QA testers, and it is friendly to AI agents: a clickable live mirror of each device and its second screen, filtered logcat, files, apps, emulators and device-linked terminals, plus Maestro flow runs on devices and Playwright test runs in desktop browsers.',
					details,
					optionalLinks: [
						{
							label: 'Download',
							url: page(''),
							description:
								'the website home page, with the download link',
						},
						{
							label: 'Source code',
							url: 'https://github.com/rddolor27/ad3-vyu',
							description: 'the GitHub repository (Apache-2.0)',
						},
						{
							label: 'Releases',
							url: 'https://github.com/rddolor27/ad3-vyu/releases',
							description: 'installers and release notes',
						},
					],
					customSets: [
						{
							label: 'Testing',
							description:
								'Maestro flows on devices and Playwright tests in desktop browsers',
							paths: ['docs/maestro*', 'docs/web-tests'],
						},
						{
							label: 'Reference',
							description:
								'shortcuts, file locations, device safety, troubleshooting and the agents page',
							paths: [
								'docs/keyboard-shortcuts',
								'docs/files-and-folders',
								'docs/device-safety',
								'docs/troubleshooting',
								'agents',
							],
						},
					],
					promote: ['docs', 'docs/install', 'agents'],
					demote: ['license', 'privacy'],
					exclude: ['license', 'privacy'],
				}),
			],
		}),
		react(),
	],
})
