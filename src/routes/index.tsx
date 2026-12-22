import { createFileRoute } from "@tanstack/react-router"
import { latestRelease } from "@/features/downloads/releases"
import HomePage from "@/features/home/HomePage"
import { pageHead } from "@/shared/lib/pageHead"
import { SITE_DESCRIPTION, SITE_TITLE } from "@/shared/lib/siteMeta"

export const Route = createFileRoute("/")({
	component: HomePage,
	head: () => {
		return pageHead(SITE_TITLE, SITE_DESCRIPTION, {
			path: "/",
			softwareVersion: latestRelease.tag,
		})
	},
})
