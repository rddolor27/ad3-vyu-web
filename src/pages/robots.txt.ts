import type { APIRoute } from 'astro'

import { withBase } from '../site'

// Named so the welcome is explicit: AI search, AI assistants fetching a page for a user, and AI training.
const AI_CRAWLERS = [
	'OAI-SearchBot',
	'ChatGPT-User',
	'GPTBot',
	'Claude-SearchBot',
	'Claude-User',
	'ClaudeBot',
	'PerplexityBot',
	'Perplexity-User',
	'Google-Extended',
	'Applebot-Extended',
	'CCBot',
	'meta-externalagent',
]

export const GET: APIRoute = ({ site }) => {
	const sitemap = new URL(withBase('sitemap-index.xml'), site).href
	const lines = [
		'# ad3.vyu: every crawler is welcome, search engines and AI crawlers alike.',
		`# A guide for AI agents: ${new URL(withBase('llms.txt'), site).href}`,
		'User-agent: *',
		...AI_CRAWLERS.map((agent) => `User-agent: ${agent}`),
		'Allow: /',
		'',
		`Sitemap: ${sitemap}`,
		'',
	]
	return new Response(lines.join('\n'), {
		headers: { 'Content-Type': 'text/plain; charset=utf-8' },
	})
}
