import type { APIRoute } from 'astro'

import { getLatestRelease } from '../lib/release'
import {
	absoluteUrl,
	DESCRIPTION,
	RELEASES_URL,
	REPO_URL,
	SITE_NAME,
} from '../site'

export const GET: APIRoute = async ({ site }) => {
	const release = await getLatestRelease()
	const body = {
		name: SITE_NAME,
		description: DESCRIPTION,
		homepage: absoluteUrl('', site),
		downloadPage: absoluteUrl('download/', site),
		source: REPO_URL,
		releases: RELEASES_URL,
		license: 'Apache-2.0',
		platform: { os: 'Windows', versions: ['10', '11'], arch: 'x64' },
		latest: release
			? {
					version: release.version,
					tag: release.tag,
					prerelease: release.prerelease,
					publishedAt: release.publishedAt,
					notes: release.notesUrl,
					installer: release.installer
						? {
								name: release.installer.name,
								url: release.installer.url,
								size: release.installer.size,
								sha256: release.installer.sha256,
							}
						: null,
				}
			: null,
		requirements: [
			'Windows 10 or 11, 64-bit, with the WebView2 Runtime (the installer adds it on Windows 10 if it is missing)',
			'Android SDK platform-tools; ad3-vyu uses the SDK adb found through ANDROID_HOME, ANDROID_SDK_ROOT or %LOCALAPPDATA%\\Android\\Sdk',
			'An Android device with USB debugging on, or an Android emulator',
			'Optional, for Maestro flows: the Maestro CLI and Java 17 or newer',
			'Optional, for web tests: Node.js and a Playwright project with its packages and browsers installed',
		],
		docs: {
			install: absoluteUrl('docs/install/', site),
			agents: absoluteUrl('agents/', site),
			llmsTxt: absoluteUrl('llms.txt', site),
		},
	}
	return new Response(`${JSON.stringify(body, null, 2)}\n`, {
		headers: { 'Content-Type': 'application/json; charset=utf-8' },
	})
}
