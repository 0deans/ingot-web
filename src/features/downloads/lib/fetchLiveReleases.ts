import type { ReleaseSnapshotEntry } from "@/features/downloads/types"

export interface ReleasesPayload {
	latestRelease: ReleaseSnapshotEntry
	previousReleases: readonly ReleaseSnapshotEntry[]
}

export interface LiveReleasesSuccess {
	ok: true
	data: ReleasesPayload
	cached: boolean
}

export interface LiveReleasesFailure {
	ok: false
	reason: string
}

export type LiveReleasesResult = LiveReleasesSuccess | LiveReleasesFailure

interface CachedReleasesRecord {
	fetchedAt: number
	latestTag: string
	releases: ReleaseSnapshotEntry[]
}

const GITHUB_RELEASES_URL = "https://api.github.com/repos/0deans/ingot/releases?per_page=100"
const CACHE_KEY = "ingot-live-releases-v1"
const CACHE_TTL_MS = 10 * 60 * 1000
const REQUEST_TIMEOUT_MS = 12_000
const LAUNCHER_TAG_PATTERN = /^v?\d+\.\d+\.\d+([.-][\w.-]+)?$/
const INSTALLER_FILE_PATTERN = /\.(exe|msi|dmg|deb|rpm|appimage|apk|zip)$/i

const isRecord = (value: unknown): value is Record<string, unknown> => {
	return typeof value === "object" && value !== null && !Array.isArray(value)
}

const isStringArray = (value: unknown): value is string[] => {
	if (!Array.isArray(value)) {
		return false
	}
	return value.every((item) => {
		return typeof item === "string"
	})
}

const isReleaseSnapshotEntry = (value: unknown): value is ReleaseSnapshotEntry => {
	if (!isRecord(value)) {
		return false
	}
	return (
		typeof value.tag === "string" &&
		typeof value.date === "string" &&
		Number.isFinite(Date.parse(value.date)) &&
		isStringArray(value.files)
	)
}

const parseCachedRecord = (raw: string): CachedReleasesRecord | null => {
	let parsed: unknown
	try {
		parsed = JSON.parse(raw)
	} catch {
		return null
	}
	if (!isRecord(parsed)) {
		return null
	}
	if (
		typeof parsed.fetchedAt !== "number" ||
		!Number.isFinite(parsed.fetchedAt) ||
		typeof parsed.latestTag !== "string" ||
		!Array.isArray(parsed.releases)
	) {
		return null
	}
	if (!parsed.releases.every(isReleaseSnapshotEntry)) {
		return null
	}
	return {
		fetchedAt: parsed.fetchedAt,
		latestTag: parsed.latestTag,
		releases: parsed.releases,
	}
}

const extractInstallerFiles = (assets: unknown): string[] => {
	if (!Array.isArray(assets)) {
		return []
	}
	const files: string[] = []
	for (const asset of assets) {
		if (!isRecord(asset) || typeof asset.name !== "string") {
			continue
		}
		const name = asset.name
		if (INSTALLER_FILE_PATTERN.test(name) && !name.includes("/")) {
			files.push(name)
		}
	}
	return files
}

export const parseGitHubReleasesPayload = (
	payload: unknown,
	fallback: ReleasesPayload,
): LiveReleasesResult => {
	if (!Array.isArray(payload)) {
		return { ok: false, reason: "GitHub releases payload is not an array" }
	}

	const parsed: ReleaseSnapshotEntry[] = []
	const seen = new Set<string>()

	for (const item of payload) {
		if (!isRecord(item)) {
			continue
		}
		if (item.draft === true || item.prerelease === true) {
			continue
		}
		if (typeof item.tag_name !== "string" || !LAUNCHER_TAG_PATTERN.test(item.tag_name)) {
			continue
		}
		if (typeof item.published_at !== "string" || !Number.isFinite(Date.parse(item.published_at))) {
			continue
		}
		if (seen.has(item.tag_name)) {
			continue
		}
		const files = extractInstallerFiles(item.assets)
		if (!files.length) {
			continue
		}
		seen.add(item.tag_name)
		parsed.push({
			tag: item.tag_name,
			date: item.published_at,
			files,
		})
	}

	// Pick the newest published launcher release that already has installer assets uploaded.
	const latestEntry = parsed.find((release) => {
		return release.files.length > 0
	})

	if (!latestEntry) {
		return { ok: false, reason: "No published launcher release with installer assets found" }
	}

	const merged: ReleaseSnapshotEntry[] = [...parsed]
	const fallbackAll = [fallback.latestRelease, ...fallback.previousReleases]
	for (const entry of fallbackAll) {
		if (!seen.has(entry.tag)) {
			seen.add(entry.tag)
			merged.push(entry)
		}
	}

	merged.sort((a, b) => {
		return Date.parse(b.date) - Date.parse(a.date)
	})

	const previousReleases = merged.filter((release) => {
		return release.tag !== latestEntry.tag
	})

	return {
		ok: true,
		cached: false,
		data: { latestRelease: latestEntry, previousReleases },
	}
}

const readCachedReleases = (): ReleasesPayload | null => {
	if (typeof window === "undefined") {
		return null
	}
	try {
		const raw = window.sessionStorage.getItem(CACHE_KEY)
		if (!raw) {
			return null
		}
		const record = parseCachedRecord(raw)
		if (!record) {
			return null
		}
		if (Date.now() - record.fetchedAt > CACHE_TTL_MS) {
			return null
		}
		const latestEntry = record.releases.find((release) => {
			return release.tag === record.latestTag
		})
		if (!latestEntry) {
			return null
		}
		return {
			latestRelease: latestEntry,
			previousReleases: record.releases.filter((release) => {
				return release.tag !== latestEntry.tag
			}),
		}
	} catch {
		return null
	}
}

const writeCachedReleases = (data: ReleasesPayload): void => {
	if (typeof window === "undefined") {
		return
	}
	try {
		const record: CachedReleasesRecord = {
			fetchedAt: Date.now(),
			latestTag: data.latestRelease.tag,
			releases: [data.latestRelease, ...data.previousReleases],
		}
		window.sessionStorage.setItem(CACHE_KEY, JSON.stringify(record))
	} catch {
		// Storage may be unavailable or full in restricted browsing modes.
	}
}

export const fetchLiveReleases = async (
	fallback: ReleasesPayload,
	signal: AbortSignal,
): Promise<LiveReleasesResult> => {
	const cached = readCachedReleases()
	if (cached) {
		return { ok: true, data: cached, cached: true }
	}

	const timeoutController = new AbortController()
	const timerId = window.setTimeout(() => {
		timeoutController.abort()
	}, REQUEST_TIMEOUT_MS)

	const forwardAbort = () => {
		timeoutController.abort()
	}
	signal.addEventListener("abort", forwardAbort, { once: true })

	try {
		const response = await fetch(GITHUB_RELEASES_URL, {
			headers: { Accept: "application/vnd.github+json" },
			signal: timeoutController.signal,
		})
		if (!response.ok) {
			return { ok: false, reason: "GitHub API responded with HTTP " + response.status }
		}
		const payload: unknown = await response.json()
		const result = parseGitHubReleasesPayload(payload, fallback)
		if (result.ok) {
			writeCachedReleases(result.data)
		}
		return result
	} catch (error: unknown) {
		if (signal.aborted) {
			return { ok: false, reason: "Request aborted" }
		}
		const message = error instanceof Error ? error.message : "Network error"
		return { ok: false, reason: message }
	} finally {
		window.clearTimeout(timerId)
		signal.removeEventListener("abort", forwardAbort)
	}
}
