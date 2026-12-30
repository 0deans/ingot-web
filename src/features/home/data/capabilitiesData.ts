export interface PillarHighlight {
	artwork: string
	title: string
	detail: string
}

export interface CapabilityPillar {
	id: string
	eyebrow: string
	title: string
	artwork: string
	accent: "amber" | "emerald"
	features: readonly string[]
	highlight: PillarHighlight
}

export const CAPABILITY_PILLARS: readonly CapabilityPillar[] = [
	{
		id: "launcher",
		eyebrow: "Client & Library",
		title: "Build every setup cleanly.",
		artwork: "/responsive/spot-anvil-144.webp",
		accent: "amber",
		features: [
			"Transactional version switching with backup & rollback",
			"World backups, dimension resets & category sync",
			"Microsoft, Ely.by & offline accounts with 3D skins",
			"Sanitized log uploads & cross-instance screenshots",
		],
		highlight: {
			artwork: "/responsive/spot-chest-144.webp",
			title: "Modrinth, CurseForge & imports",
			detail: "Mods, shaders, modpacks · ATLauncher, FTB & Technic",
		},
	},
	{
		id: "hosting",
		eyebrow: "Hosting & Control",
		title: "Host from one forge.",
		artwork: "/responsive/spot-beacon-144.webp",
		accent: "emerald",
		features: [
			"Live console with CPU, RAM, storage & player metrics",
			"Whitelist, bans, ops, properties & plugin manager",
			"22 languages · Light, Dark, Purple & Custom JSON themes",
			"Four nav layouts & optional Discord Rich Presence",
		],
		highlight: {
			artwork: "/responsive/spot-map-144.webp",
			title: "Live map & playit.gg tunnels",
			detail: "Ingot Companion memory map + idle server sleep",
		},
	},
]

export const REMOTE_GRANT_LEVELS = [
	{ name: "None", detail: "No server visibility.", dotClass: "bg-sage/45" },
	{ name: "View", detail: "Metrics, status & live map.", dotClass: "bg-cream-soft/80" },
	{ name: "Operate", detail: "Console & player controls.", dotClass: "bg-amber" },
	{ name: "Admin", detail: "Restarts, lifecycle & settings.", dotClass: "bg-emerald-glow" },
] as const
