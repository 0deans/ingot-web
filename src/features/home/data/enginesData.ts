export type EngineAccent =
	| "grass"
	| "parchment"
	| "violet"
	| "copper"
	| "steel"
	| "indigo"
	| "slate"
	| "frost"
	| "amethyst"
	| "mint"
	| "pumpkin"

export interface EngineItem {
	id: string
	name: string
	note: string
	icon: string
	accent: EngineAccent
	pixelated?: boolean
}

export interface ServerCoreItem extends EngineItem {
	summary: string
	tags: readonly string[]
}

export const CLIENT_LOADERS: readonly EngineItem[] = [
	{
		id: "vanilla",
		name: "Vanilla",
		note: "Java Edition",
		icon: "/loaders/vanilla.svg",
		accent: "grass",
	},
	{
		id: "fabric",
		name: "Fabric",
		note: "Mod loader",
		icon: "/loaders/fabric.svg",
		accent: "parchment",
	},
	{ id: "quilt", name: "Quilt", note: "Mod loader", icon: "/loaders/quilt.svg", accent: "violet" },
	{
		id: "neoforge",
		name: "NeoForge",
		note: "Mod loader",
		icon: "/loaders/neoforge.svg",
		accent: "copper",
	},
	{ id: "forge", name: "Forge", note: "Mod loader", icon: "/loaders/forge.png", accent: "steel" },
	{
		id: "horizon",
		name: "Horizon",
		note: "Rust client",
		icon: "/loaders/horizon.svg",
		accent: "indigo",
	},
	{
		id: "bedrock",
		name: "Bedrock",
		note: "Crossplay",
		icon: "/loaders/bedrock.svg",
		accent: "slate",
	},
]

export const SERVER_CORES: readonly ServerCoreItem[] = [
	{
		id: "paper",
		name: "Paper",
		note: "Plugins + map",
		icon: "/loaders/paper.svg",
		accent: "frost",
		summary:
			"Fast plugin server compatible with Bukkit & Spigot packs, with live world map streaming via Ingot Companion.",
		tags: ["Plugins", "Live map", "Java"],
	},
	{
		id: "purpur",
		name: "Purpur",
		note: "Plugins + map",
		icon: "/loaders/purpur.svg",
		accent: "amethyst",
		summary:
			"Drop-in Paper fork adding extra gameplay toggles alongside broad plugin support and live world map streaming.",
		tags: ["Plugins", "Live map", "Toggles"],
	},
	{
		id: "folia",
		name: "Folia",
		note: "Region-threaded",
		icon: "/loaders/folia.svg",
		accent: "mint",
		summary:
			"Region-threaded server core built to split big multiplayer worlds across multiple CPU cores.",
		tags: ["Threaded", "Plugins", "Scale"],
	},
	{
		id: "pumpkin",
		name: "Pumpkin",
		note: "Rust server",
		icon: "/loaders/pumpkin.png",
		accent: "pumpkin",
		pixelated: true,
		summary: "Native Rust Minecraft server core built for fast startup and lean memory usage.",
		tags: ["Rust", "Low RAM", "Fast"],
	},
	{
		id: "fabric",
		name: "Fabric",
		note: "Mods + map",
		icon: "/loaders/fabric.svg",
		accent: "parchment",
		summary:
			"Lightweight modded server core with fast version updates and Ingot Companion live map support.",
		tags: ["Mods", "Live map", "Light"],
	},
	{
		id: "neoforge",
		name: "NeoForge",
		note: "Modded",
		icon: "/loaders/neoforge.svg",
		accent: "copper",
		summary:
			"Modern modded server core designed for large community modpacks with isolated instance config.",
		tags: ["Mods", "Modpacks", "Java"],
	},
	{
		id: "forge",
		name: "Forge",
		note: "Modded",
		icon: "/loaders/forge.png",
		accent: "steel",
		summary: "Classic modded server core covering legacy and modern modpacks with managed backups.",
		tags: ["Mods", "Legacy", "Modpacks"],
	},
	{
		id: "quilt",
		name: "Quilt",
		note: "Modded",
		icon: "/loaders/quilt.svg",
		accent: "violet",
		summary:
			"Modular modded server core supporting Quilt packages alongside many Fabric-compatible mods.",
		tags: ["Mods", "Modular", "Java"],
	},
	{
		id: "vanilla",
		name: "Vanilla",
		note: "Official jar",
		icon: "/loaders/vanilla.svg",
		accent: "grass",
		summary:
			"Official unmodified Mojang server jar with direct version picking, whitelist tools, and backups.",
		tags: ["Official", "Pure", "Backups"],
	},
	{
		id: "bedrock",
		name: "Bedrock",
		note: "BDS + packs",
		icon: "/loaders/bedrock.svg",
		accent: "slate",
		summary:
			"Official Bedrock Dedicated Server with behavior/resource pack management for crossplay worlds.",
		tags: ["BDS", "Crossplay", "Packs"],
	},
]
