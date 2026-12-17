import { defineRouteMiddleware } from '@astrojs/starlight/route-data'
import {
	PUBLIC_BING_SITE_VERIFICATION,
	PUBLIC_GOOGLE_SITE_VERIFICATION,
} from 'astro:env/server'

import {
	breadcrumbSchema,
	faqFromMarkdown,
	faqSchema,
	type JsonLd,
	serializeJsonLd,
	techArticleSchema,
	websiteSchema,
} from './lib/schema'
import { absoluteUrl, canonicalUrl, SITE_NAME, withBase } from './site'

export const onRequest = defineRouteMiddleware((context) => {
	const route = context.locals.starlightRoute
	const { id, entry, head } = route
	const site = context.site
	const homeUrl = absoluteUrl('', site)

	head.push(
		{
			tag: 'meta',
			attrs: {
				property: 'og:image',
				content: absoluteUrl('og.png', site),
			},
		},
		{ tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
		{ tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
		{
			tag: 'meta',
			attrs: {
				property: 'og:image:alt',
				content:
					'ad3-vyu: two Android emulators mirrored side by side in one window',
			},
		},
		{
			tag: 'meta',
			attrs: {
				name: 'twitter:image',
				content: absoluteUrl('og.png', site),
			},
		},
		{ tag: 'meta', attrs: { name: 'theme-color', content: '#111317' } },
		{
			tag: 'link',
			attrs: {
				rel: 'apple-touch-icon',
				href: withBase('apple-touch-icon.png'),
			},
		},
	)
	if (PUBLIC_GOOGLE_SITE_VERIFICATION) {
		head.push({
			tag: 'meta',
			attrs: {
				name: 'google-site-verification',
				content: PUBLIC_GOOGLE_SITE_VERIFICATION,
			},
		})
	}
	if (PUBLIC_BING_SITE_VERIFICATION) {
		head.push({
			tag: 'meta',
			attrs: {
				name: 'msvalidate.01',
				content: PUBLIC_BING_SITE_VERIFICATION,
			},
		})
	}

	if (id === '404') return

	// Starlight builds these from the host it's served on; the main address is the same for every copy.
	const canonical = canonicalUrl(`${id}/`)
	for (const { tag, attrs } of head) {
		if (tag === 'link' && attrs?.rel === 'canonical') attrs.href = canonical
		if (tag === 'meta' && attrs?.property === 'og:url') {
			attrs.content = canonical
		}
	}

	head.push({
		tag: 'link',
		attrs: {
			rel: 'alternate',
			type: 'text/markdown',
			title: 'This page as Markdown',
			href: withBase(`${id}.md`),
		},
	})

	const pageUrl = absoluteUrl(`${id}/`, site)
	const title = entry.data.title
	const crumbs = [{ name: SITE_NAME, url: homeUrl }]
	if (id.startsWith('docs/')) {
		crumbs.push({ name: 'Docs', url: absoluteUrl('docs/', site) })
	}
	crumbs.push({ name: title, url: pageUrl })

	const data: JsonLd[] = [
		websiteSchema(homeUrl),
		breadcrumbSchema(crumbs),
		techArticleSchema(title, entry.data.description, pageUrl),
	]
	if (id === 'faq' && entry.body) {
		data.push(faqSchema(faqFromMarkdown(entry.body)))
	}
	for (const item of data) {
		head.push({
			tag: 'script',
			attrs: { type: 'application/ld+json' },
			content: serializeJsonLd(item),
		})
	}
})
