export const VIEWER_SCREENS = [
	{
		id: "play",
		title: "Library",
		tagline: "Every engine, one forge",
		description:
			"Fabric, Forge, NeoForge, Quilt, Horizon, Bedrock and vanilla instances with individual play times, modpacks, and fast launching.",
		bullets: [
			"Search & install from Modrinth and CurseForge",
			"Import existing setups from ATLauncher, FTB & Technic",
			"Transactional version switching with backups & rollback",
		],
	},
	{
		id: "servers",
		title: "Servers",
		tagline: "Host straight from Ingot",
		description:
			"Create, run, and monitor Paper, Purpur, Folia, Pumpkin, Bedrock, Fabric, Forge, NeoForge, Quilt, and vanilla servers in the same app.",
		bullets: [
			"Live console, CPU/RAM/storage telemetry & idle sleep",
			"Built-in playit.gg tunnel sharing, plugins & allowlist",
			"Live world map fed from memory via Ingot Companion",
		],
	},
	{
		id: "appearance",
		title: "Appearance",
		tagline: "Styled the way you play",
		description:
			"Light, Dark, Purple, and full Custom JSON themes paired with four navigation layouts and 22 languages.",
		bullets: [
			"Sonoma Sidebar, Collapsible Rail, Sequoia Island & Top Capsule",
			"Copy & share full custom color-token JSON presets",
			"3D skin wardrobe for Microsoft, Ely.by & offline accounts",
		],
	},
	{
		id: "remote",
		title: "Remote Access",
		tagline: "Paired device control",
		description:
			"Pair a desktop or Android device via QR code or single-use 2-minute invitation to monitor and manage hosted servers anywhere.",
		bullets: [
			"LAN-only mode or gated relay connectivity",
			"Cumulative grants: None, View, Operate, or Admin",
			"Append-only audit log for every remote action",
		],
	},
] as const

export type ScreenId = (typeof VIEWER_SCREENS)[number]["id"]
export type PreviewScreen = (typeof VIEWER_SCREENS)[number]
export type PreviewDevice = "Desktop" | "Android"

export const isScreenId = (value: string | number | null | undefined): value is ScreenId => {
	if (typeof value !== "string") {
		return false
	}
	return VIEWER_SCREENS.some((screen) => {
		return screen.id === value
	})
}
