import snapshot from "@/features/downloads/releases.json"
import {
	platforms,
	type InstallerBuild,
	type Platform,
	type ReleaseSnapshotEntry,
} from "@/features/downloads/types"

export { platforms }
export type { InstallerBuild, Platform, ReleaseSnapshotEntry }

const FORMATS = [
	{ suffix: "-setup.exe", platform: "Windows", label: "Setup .exe", arch: "x64" },
	{ suffix: ".msi", platform: "Windows", label: "MSI", arch: "x64" },
	{ suffix: "portable.exe", platform: "Windows", label: "Portable EXE", arch: "x64" },
	{ suffix: "portable.zip", platform: "Windows", label: "Portable ZIP", arch: "x64" },
	{ suffix: ".dmg", platform: "macOS", label: "Disk image .dmg", arch: "Universal" },
	{ suffix: ".appimage", platform: "Linux", label: "AppImage", arch: "x64" },
	{ suffix: ".deb", platform: "Linux", label: "DEB", arch: "x64" },
	{ suffix: ".rpm", platform: "Linux", label: "RPM", arch: "x64" },
	{ suffix: ".apk", platform: "Android", label: "APK", arch: "ARM64" },
] as const

export const RELEASES_BASE_URL = "https://github.com/0deans/ingot/releases/download/"

export const getInstallersForPlatform = (
	release: ReleaseSnapshotEntry,
	platform: Platform,
): InstallerBuild[] => {
	const options = FORMATS.filter((format) => {
		return format.platform === platform
	})

	return options.flatMap((format) => {
		const files = release.files.filter((file) => {
			return file.toLowerCase().endsWith(format.suffix)
		})

		return files.map((file) => {
			const href =
				RELEASES_BASE_URL + encodeURIComponent(release.tag) + "/" + encodeURIComponent(file)
			const label = file.includes("Server-Host") ? "Server Host APK" : format.label
			const arch = file.toLowerCase().includes("universal") ? "Universal" : format.arch
			return { file, href, label, arch }
		})
	})
}

export const isPlatform = (value: string | number | null | undefined): value is Platform => {
	if (typeof value !== "string") {
		return false
	}
	return platforms.some((platform) => {
		return platform === value
	})
}

const foundLatest = snapshot.releases.find((release) => {
	return release.tag === snapshot.latest
})

if (!foundLatest) {
	throw new Error("Published latest version missing from release archive")
}

export const latestRelease: ReleaseSnapshotEntry = foundLatest

export const previousReleases: readonly ReleaseSnapshotEntry[] = snapshot.releases.filter(
	(release) => {
		return release.tag !== snapshot.latest
	},
)

const dateFormatter = new Intl.DateTimeFormat("en-US", {
	timeZone: "UTC",
	month: "short",
	day: "numeric",
	year: "numeric",
})

export const formatReleaseDate = (release: ReleaseSnapshotEntry): string => {
	return dateFormatter.format(new Date(release.date))
}
