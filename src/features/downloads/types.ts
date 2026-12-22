export const platforms = ["Windows", "macOS", "Linux", "Android"] as const
export type Platform = (typeof platforms)[number]

export interface ReleaseSnapshotEntry {
	tag: string
	date: string
	files: string[]
}

export interface InstallerBuild {
	file: string
	href: string
	label: string
	arch: string
}
