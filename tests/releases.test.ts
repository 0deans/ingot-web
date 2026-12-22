import { expect, it } from "vitest"
import { parseGitHubReleasesPayload } from "@/features/downloads/lib/fetchLiveReleases"
import {
	getInstallersForPlatform,
	latestRelease,
	platforms,
	previousReleases,
} from "@/features/downloads/releases"

it("offers each published installer exactly once under its original filename", () => {
	const releases = [latestRelease, ...previousReleases]
	const tags = releases.map((release) => {
		return release.tag
	})
	expect(new Set(tags).size).toBe(releases.length)

	for (const release of releases) {
		const builds = platforms.flatMap((platform) => {
			return getInstallersForPlatform(release, platform)
		})
		const files = builds.map((build) => {
			return build.file
		})
		expect(files.sort()).toEqual([...release.files].sort())

		for (const build of builds) {
			expect(build.href).toBe(
				"https://github.com/0deans/ingot/releases/download/" +
					release.tag +
					"/" +
					encodeURIComponent(build.file),
			)
		}
	}
})

it("labels universal and ARM64 Android APKs accurately", () => {
	const builds = getInstallersForPlatform(
		{
			tag: "v9.9.9",
			date: "2026-12-22T00:00:00Z",
			files: ["Ingot_9.9.9_universal.apk", "Ingot_9.9.9_aarch64.apk"],
		},
		"Android",
	)
	const archByFile = new Map(
		builds.map((build) => {
			return [build.file, build.arch]
		}),
	)
	expect(archByFile.get("Ingot_9.9.9_universal.apk")).toBe("Universal")
	expect(archByFile.get("Ingot_9.9.9_aarch64.apk")).toBe("ARM64")
})

it("parses live GitHub releases, skips invalid/empty entries, and merges fallback history", () => {
	const fallback = {
		latestRelease: {
			tag: "v0.5.0",
			date: "2026-10-01T00:00:00Z",
			files: ["Ingot_0.5.0_x64-setup.exe"],
		},
		previousReleases: [
			{
				tag: "v0.4.0",
				date: "2026-09-01T00:00:00Z",
				files: ["Ingot_0.4.0_x64-setup.exe"],
			},
		],
	}

	const apiPayload = [
		{
			tag_name: "v9.0.0-draft",
			published_at: "2026-12-22T01:00:00Z",
			draft: true,
			prerelease: false,
			assets: [{ name: "Ingot_9.0.0_x64-setup.exe" }],
		},
		{
			tag_name: "v9.0.0-rc.1",
			published_at: "2026-12-22T00:50:00Z",
			draft: false,
			prerelease: true,
			assets: [{ name: "Ingot_9.0.0_x64-setup.exe" }],
		},
		{
			tag_name: "android-abc123-def456",
			published_at: "2026-12-22T00:40:00Z",
			draft: false,
			prerelease: false,
			assets: [{ name: "Ingot_test.apk" }],
		},
		{
			tag_name: "v1.0.1",
			published_at: "2026-12-22T00:30:00Z",
			draft: false,
			prerelease: false,
			assets: [{ name: "latest.json" }],
		},
		{
			tag_name: "v1.0.0",
			published_at: "2026-12-21T00:00:00Z",
			draft: false,
			prerelease: false,
			assets: [
				{ name: "Ingot_1.0.0_x64-setup.exe" },
				{ name: "Ingot_1.0.0_x64-setup.exe.sig" },
				{ name: "Ingot_1.0.0_universal.apk" },
				{ name: "Ingot_1.0.0_universal.app.tar.gz" },
				{ name: "latest.json" },
			],
		},
	]

	const parsed = parseGitHubReleasesPayload(apiPayload, fallback)
	expect(parsed.ok).toBe(true)
	if (!parsed.ok) {
		return
	}
	expect(parsed.data.latestRelease.tag).toBe("v1.0.0")
	expect(parsed.data.latestRelease.files).toEqual([
		"Ingot_1.0.0_x64-setup.exe",
		"Ingot_1.0.0_universal.apk",
	])
	expect(
		parsed.data.previousReleases.map((release) => {
			return release.tag
		}),
	).toEqual(["v0.5.0", "v0.4.0"])

	expect(parseGitHubReleasesPayload({ message: "rate limited" }, fallback).ok).toBe(false)
	expect(parseGitHubReleasesPayload([], fallback).ok).toBe(false)
})
