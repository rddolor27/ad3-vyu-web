import type { APIRoute, GetStaticPaths } from 'astro'
import { type CollectionEntry, getCollection } from 'astro:content'

import { absoluteUrl } from '../site'

interface Props {
	entry: CollectionEntry<'docs'>
}

export const getStaticPaths = (async () => {
	const entries = await getCollection('docs')
	return entries
		.filter((entry) => entry.id !== '404')
		.map((entry) => ({ params: { slug: entry.id }, props: { entry } }))
}) satisfies GetStaticPaths

// Docs link with root paths such as /docs/install/; the copy gets full URLs so it reads well anywhere.
const absoluteLinks = (
	markdown: string,
	pageUrl: string,
	site: URL | undefined,
): string =>
	markdown.replace(
		/\]\((\/(?!\/)[^)\s]*|#[^)\s]*)\)/g,
		(_match, href: string) =>
			href.startsWith('#')
				? `](${pageUrl}${href})`
				: `](${absoluteUrl(href, site)})`,
	)

export const GET: APIRoute<Props> = ({ props, site }) => {
	const { entry } = props
	const pageUrl = absoluteUrl(`${entry.id}/`, site)
	const parts = [`# ${entry.data.title}`, '']
	if (entry.data.description) parts.push(`> ${entry.data.description}`, '')
	parts.push(`Web page: ${pageUrl}`, '')
	parts.push(absoluteLinks((entry.body ?? '').trim(), pageUrl, site), '')
	return new Response(parts.join('\n'), {
		headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
	})
}
