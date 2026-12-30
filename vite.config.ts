import { fileURLToPath, URL } from "node:url"
import tailwindcss from "@tailwindcss/vite"
import { tanstackStart } from "@tanstack/react-start/plugin/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import { normalizeOriginUrl, robotsSitemapPlugin } from "./plugins/robotsSitemapPlugin.ts"

const siteUrl = normalizeOriginUrl(process.env.VITE_SITE_URL)

export default defineConfig({
	plugins: [
		tanstackStart({
			pages: [
				{ path: "/" },
				{
					path: "/404",
					prerender: { outputPath: "/404.html" },
					sitemap: { exclude: true },
				},
			],
			prerender: { enabled: true, crawlLinks: false },
			sitemap: siteUrl ? { enabled: true, host: siteUrl } : undefined,
		}),
		react(),
		tailwindcss(),
		robotsSitemapPlugin(siteUrl),
	],
	resolve: {
		alias: {
			"@": fileURLToPath(new URL("./src", import.meta.url)),
		},
	},
	build: {
		rolldownOptions: {
			output: {
				codeSplitting: {
					groups: [
						{
							name: "site-shared",
							minShareCount: 3,
							test: /[\\/]node_modules[\\/]/,
							includeDependenciesRecursively: true,
						},
						{
							name: "react-vendor",
							priority: 10,
							test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/,
						},
					],
				},
			},
		},
	},
})
