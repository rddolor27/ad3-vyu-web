import type { Release } from './release'
import {
	AUTHOR,
	DESCRIPTION,
	LATEST_RELEASE_URL,
	LICENSE_URL,
	OPERATING_SYSTEMS,
	REPO_URL,
	SITE_NAME,
} from '../site'

export type JsonLd = Record<string, unknown>

/** JSON-LD inside a script tag: `<` is escaped so the text can never close the tag. */
export const serializeJsonLd = (data: JsonLd): string =>
	JSON.stringify(data).replace(/</g, '\\u003c')

export const websiteSchema = (homeUrl: string): JsonLd => ({
	'@context': 'https://schema.org',
	'@type': 'WebSite',
	name: SITE_NAME,
	alternateName: ['ad3.vyu', 'ad3 vyu', 'ad3vyu'],
	url: homeUrl,
	description: DESCRIPTION,
})

export const softwareSchema = (
	homeUrl: string,
	screenshotUrl: string,
	release: Release | null,
): JsonLd => ({
	'@context': 'https://schema.org',
	'@type': 'SoftwareApplication',
	name: SITE_NAME,
	alternateName: ['ad3.vyu', 'ad3 vyu', 'ad3vyu'],
	description:
		'Lightweight multi-screen testing app for Windows, macOS and Linux, built with Rust: live, clickable mirrors of Android phones, tablets, point-of-sale (POS) terminals, kiosks, rugged handhelds and emulators, each with its second screen, logcat, files and terminal, plus Maestro flows on devices and Playwright tests of web apps. Friendly to AI agents.',
	applicationCategory: 'DeveloperApplication',
	keywords: [
		'multi-screen testing',
		'multi-device testing',
		'multiple Android screens',
		'Android testing',
		'Android POS testing',
		'point-of-sale (POS) app testing',
		'customer-facing display',
		'kitchen display system',
		'kiosk app testing',
		'digital signage testing',
		'rugged handheld testing',
		'web app testing',
		'AI agent friendly',
		'AI agent testing',
		'QA testing',
		'lightweight',
		'Rust',
		'Tauri',
		'Android screen mirroring',
		'logcat viewer',
		'Maestro',
		'Playwright',
	],
	operatingSystem: OPERATING_SYSTEMS,
	url: homeUrl,
	downloadUrl: release
		? new URL('download/', homeUrl).href
		: LATEST_RELEASE_URL,
	...(release
		? {
				softwareVersion: release.version,
				datePublished: release.publishedAt,
			}
		: {}),
	license: LICENSE_URL,
	isAccessibleForFree: true,
	audience: {
		'@type': 'Audience',
		audienceType:
			'Android, point-of-sale (POS), kiosk and web app developers, QA testers and AI agents',
	},
	offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
	screenshot: screenshotUrl,
	codeRepository: REPO_URL,
	sameAs: [REPO_URL],
	author: { '@type': 'Person', name: AUTHOR.name, url: AUTHOR.url },
})

export const breadcrumbSchema = (
	items: ReadonlyArray<{ name: string; url: string }>,
): JsonLd => ({
	'@context': 'https://schema.org',
	'@type': 'BreadcrumbList',
	itemListElement: items.map((item, index) => ({
		'@type': 'ListItem',
		position: index + 1,
		name: item.name,
		item: item.url,
	})),
})

export const techArticleSchema = (
	title: string,
	description: string | undefined,
	url: string,
): JsonLd => ({
	'@context': 'https://schema.org',
	'@type': 'TechArticle',
	headline: title,
	...(description ? { description } : {}),
	url,
	inLanguage: 'en',
	about: { '@type': 'SoftwareApplication', name: SITE_NAME },
	author: { '@type': 'Person', name: AUTHOR.name, url: AUTHOR.url },
})

export const faqSchema = (
	entries: ReadonlyArray<{ question: string; answer: string }>,
): JsonLd => ({
	'@context': 'https://schema.org',
	'@type': 'FAQPage',
	mainEntity: entries.map((entry) => ({
		'@type': 'Question',
		name: entry.question,
		acceptedAnswer: { '@type': 'Answer', text: entry.answer },
	})),
})

/** Reads `## Question` sections of a Markdown page into plain-text question and answer pairs. */
export const faqFromMarkdown = (
	body: string,
): Array<{ question: string; answer: string }> => {
	const entries: Array<{ question: string; answer: string }> = []
	const sections = body.split(/^## /m).slice(1)
	for (const section of sections) {
		const [heading = '', ...rest] = section.split('\n')
		const answer = rest
			.join('\n')
			.replace(/```[\s\S]*?```/g, '')
			.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
			.replace(/[`*_>]/g, '')
			.replace(/\s+/g, ' ')
			.trim()
		const question = heading.trim()
		if (question && answer) entries.push({ question, answer })
	}
	return entries
}
