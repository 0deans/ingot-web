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
							name: "react-vendor",
							test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/,
						},
						{
							name: "router-vendor",
							test: /node_modules[\\/]@tanstack[\\/]/,
						},
						{
							name: "motion-vendor",
							test: /node_modules[\\/](motion|framer-motion|motion-dom|motion-utils)[\\/]/,
						},
						{
							name: "ui-vendor",
							test: /node_modules[\\/](@base-ui|@floating-ui|lucide-react)[\\/]/,
						},
					],
				},
			},
		},
	},
})
