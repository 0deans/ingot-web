import { fileURLToPath, URL } from "node:url"
import tailwindcss from "@tailwindcss/vite"
import { tanstackStart } from "@tanstack/react-start/plugin/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

export default defineConfig({
	plugins: [tanstackStart({ prerender: { enabled: true } }), react(), tailwindcss()],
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
