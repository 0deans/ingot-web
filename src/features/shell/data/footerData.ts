export interface FooterLinkItem {
	label: string
	href: string
	external?: boolean
}

export interface FooterLinkGroup {
	heading: string
	links: readonly FooterLinkItem[]
}

export const FOOTER_LINK_GROUPS: readonly FooterLinkGroup[] = [
	{
		heading: "On this page",
		links: [
			{ label: "Top & download", href: "/#top" },
			{ label: "App preview", href: "/#preview" },
			{ label: "Loaders & cores", href: "/#engines" },
			{ label: "Remote control", href: "/#remote-highlight" },
		],
	},
	{
		heading: "Ecosystem",
		links: [
			{ label: "Modrinth", href: "https://modrinth.com", external: true },
			{ label: "CurseForge", href: "https://www.curseforge.com/minecraft", external: true },
			{ label: "playit.gg tunnels", href: "https://playit.gg", external: true },
			{ label: "Ely.by skins", href: "https://ely.by", external: true },
		],
	},
	{
		heading: "Project",
		links: [
			{ label: "GitHub repo", href: "https://github.com/0deans/ingot", external: true },
			{
				label: "All releases",
				href: "https://github.com/0deans/ingot/releases",
				external: true,
			},
			{ label: "Issue tracker", href: "https://github.com/0deans/ingot/issues", external: true },
			{
				label: "GPL-3.0 license",
				href: "https://github.com/0deans/ingot/blob/main/LICENSE",
				external: true,
			},
		],
	},
]

export const FOOTER_PLATFORM_BADGES = [
	"Windows x64",
	"macOS Universal",
	"Linux x64",
	"Android ARM64",
] as const
