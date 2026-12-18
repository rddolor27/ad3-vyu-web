import type { APIRoute } from 'astro'

import { type Download, getLatestRelease } from '../lib/release'
import {
	absoluteUrl,
	DESCRIPTION,
	RELEASES_URL,
	REPO_URL,
	SITE_NAME,
} from '../site'

export const GET: APIRoute = async ({ site }) => {
	const release = await getLatestRelease()
	const toFile = (download: Download): Record<string, unknown> => ({
		platform: download.platform,
		label: download.label,
		name: download.name,
		url: download.url,
		size: download.size,
		sha256: download.sha256,
	})
	const windowsInstaller = release?.downloads.find((download) =>
		download.name.endsWith('_x64-setup.exe'),
	)
	const body = {
		name: SITE_NAME,
		description: DESCRIPTION,
		homepage: absoluteUrl('', site),
		downloadPage: absoluteUrl('download/', site),
		source: REPO_URL,
		releases: RELEASES_URL,
		license: 'Apache-2.0',
		platforms: [
			{ os: 'Windows', versions: ['10', '11'], arch: ['x64', 'arm64'] },
			{ os: 'macOS', arch: ['arm64', 'x64'] },
			{ os: 'Linux', arch: ['x64', 'arm64'] },
		],
		latest: release
			? {
					version: release.version,
					tag: release.tag,
					prerelease: release.prerelease,
					publishedAt: release.publishedAt,
					notes: release.notesUrl,
					downloads: release.downloads.map(toFile),
					// The Windows x64 installer, kept for readers of the first format.
					installer: windowsInstaller
						? {
								name: windowsInstaller.name,
								url: windowsInstaller.url,
								size: windowsInstaller.size,
								sha256: windowsInstaller.sha256,
							}
						: null,
				}
			: null,
		requirements: [
			'Windows 10 or 11 with the WebView2 Runtime (the installer adds it on Windows 10 if it is missing), macOS on Apple silicon or Intel, or Linux (x64 or ARM64) with WebKitGTK 4.1',
			'Android SDK platform-tools; ad3-vyu uses the SDK adb found through ANDROID_HOME, ANDROID_SDK_ROOT or the Android Studio default SDK folder (%LOCALAPPDATA%\\Android\\Sdk, ~/Library/Android/sdk or ~/Android/Sdk)',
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
