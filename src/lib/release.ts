import { GITHUB_TOKEN } from 'astro:env/server'

export interface ReleaseAsset {
	name: string
	url: string
	size: number
	sha256: string | null
}

export interface Release {
	version: string
	tag: string
	publishedAt: string
	notesUrl: string
	prerelease: boolean
	installer: ReleaseAsset | null
}

interface GithubAsset {
	name?: unknown
	browser_download_url?: unknown
	size?: unknown
	digest?: unknown
}

interface GithubRelease {
	tag_name?: unknown
	published_at?: unknown
	html_url?: unknown
	draft?: unknown
	prerelease?: unknown
	assets?: unknown
}

// The list, not /releases/latest: that one skips pre-releases.
const API_URL =
	'https://api.github.com/repos/rddolor27/ad3-vyu/releases?per_page=20'

const INSTALLER = /_x64-setup\.exe$/

const toAsset = (raw: GithubAsset): ReleaseAsset | null => {
	if (
		typeof raw.name !== 'string' ||
		typeof raw.browser_download_url !== 'string' ||
		typeof raw.size !== 'number'
	) {
		return null
	}
	const digest =
		typeof raw.digest === 'string' && raw.digest.startsWith('sha256:')
			? raw.digest.slice('sha256:'.length)
			: null
	return {
		name: raw.name,
		url: raw.browser_download_url,
		size: raw.size,
		sha256: digest,
	}
}

const toRelease = (body: GithubRelease): Release | null => {
	if (
		body.draft === true ||
		typeof body.tag_name !== 'string' ||
		typeof body.published_at !== 'string' ||
		typeof body.html_url !== 'string'
	) {
		return null
	}
	const assets = Array.isArray(body.assets) ? body.assets : []
	const installer =
		assets
			.map((asset: GithubAsset) => toAsset(asset))
			.find(
				(asset): asset is ReleaseAsset =>
					asset !== null && INSTALLER.test(asset.name),
			) ?? null
	return {
		version: body.tag_name.replace(/^v/, ''),
		tag: body.tag_name,
		publishedAt: body.published_at,
		notesUrl: body.html_url,
		prerelease: body.prerelease === true,
		installer,
	}
}

const fetchLatest = async (): Promise<Release | null> => {
	const headers: Record<string, string> = {
		Accept: 'application/vnd.github+json',
		'User-Agent': 'ad3-vyu-web-build',
	}
	if (GITHUB_TOKEN) headers['Authorization'] = `Bearer ${GITHUB_TOKEN}`
	try {
		const response = await fetch(API_URL, {
			headers,
			signal: AbortSignal.timeout(15_000),
		})
		if (!response.ok) return null
		const body: unknown = await response.json()
		if (!Array.isArray(body)) return null
		const releases = body
			.map((release: GithubRelease) => toRelease(release))
			.filter((release): release is Release => release !== null)
			.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
		return releases[0] ?? null
	} catch {
		return null
	}
}

let latest: Promise<Release | null> | undefined

/** The newest published release, pre-releases included, read once per build; null before the first release or when GitHub can't be reached. */
export const getLatestRelease = (): Promise<Release | null> => {
	latest ??= fetchLatest()
	return latest
}

export const formatSize = (bytes: number): string =>
	`${(bytes / (1024 * 1024)).toFixed(1)} MB`

export const formatDate = (iso: string): string =>
	new Date(iso).toLocaleDateString('en-US', {
		year: 'numeric',
		month: 'long',
		day: 'numeric',
		timeZone: 'UTC',
	})
