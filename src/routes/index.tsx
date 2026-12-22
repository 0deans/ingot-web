import { createFileRoute } from "@tanstack/react-router"
import HomePage from "@/features/home/HomePage"
import { pageHead } from "@/shared/lib/pageHead"

export const Route = createFileRoute("/")({
	component: HomePage,
	head: () => {
		return pageHead(
			"Ingot – Open-Source Minecraft Launcher & Server Host",
			"Free, open-source Minecraft launcher and server host for Windows, macOS, Linux, and Android. Launch Java, Horizon, and Bedrock setups and host ten server cores.",
		)
	},
})
