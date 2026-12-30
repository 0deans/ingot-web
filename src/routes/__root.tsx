import interUrl from "@fontsource-variable/inter/files/inter-latin-wght-normal.woff2?url"
import jetbrainsMonoUrl from "@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2?url"
import departureMonoUrl from "@fontsource/departure-mono/files/departure-mono-latin-400-normal.woff2?url"
import jersey10Url from "@fontsource/jersey-10/files/jersey-10-latin-400-normal.woff2?url"
import jersey15Url from "@fontsource/jersey-15/files/jersey-15-latin-400-normal.woff2?url"
import { createRootRoute, HeadContent, Scripts } from "@tanstack/react-router"
import type { ReactNode } from "react"
import SiteShell from "@/features/shell/components/SiteShell"
import RootErrorFallback from "@/shared/components/errors/RootErrorFallback"
import stylesheet from "@/styles/globals.css?url"

interface DocumentProps {
	children: ReactNode
}

const Document = ({ children }: DocumentProps) => {
	return (
		<html lang="en" className="dark">
			<head>
				<HeadContent />
			</head>
			<body>
				{children}
				<Scripts />
			</body>
		</html>
	)
}

export const Route = createRootRoute({
	head: () => {
		return {
			meta: [
				{ charSet: "utf-8" },
				{ name: "viewport", content: "width=device-width, initial-scale=1" },
				{ name: "color-scheme", content: "dark" },
				{ name: "theme-color", content: "#101813" },
			],
			links: [
				{ rel: "icon", type: "image/svg+xml", href: "/ingot.svg" },
				{ rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32x32.png" },
				{ rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" },
				{ rel: "manifest", href: "/site.webmanifest" },
				{
					rel: "preload",
					as: "image",
					imageSrcSet:
						"/art/hero-forge-640.webp 640w, /art/hero-forge-960.webp 960w, /art/hero-forge-1344.webp 1344w",
					imageSizes: "100vw",
					media: "(min-width: 1024px)",
					fetchPriority: "high",
				},
				{
					rel: "preload",
					as: "image",
					type: "image/avif",
					href: "/responsive/hero-forge-portrait-640.avif",
					media: "(width < 640px)",
					fetchPriority: "high",
				},
				{
					rel: "preload",
					as: "image",
					href: "/art/hero-forge-portrait-864.webp",
					media: "(640px <= width < 1024px)",
					fetchPriority: "high",
				},
				{
					rel: "preload",
					as: "font",
					type: "font/woff2",
					href: jersey10Url,
					crossOrigin: "anonymous",
					media: "(min-resolution: 1.5dppx)",
				},
				{
					rel: "preload",
					as: "font",
					type: "font/woff2",
					href: jersey15Url,
					crossOrigin: "anonymous",
					media: "(max-resolution: 1.49dppx)",
				},
				{
					rel: "preload",
					as: "font",
					type: "font/woff2",
					href: departureMonoUrl,
					crossOrigin: "anonymous",
				},
				{
					rel: "preload",
					as: "font",
					type: "font/woff2",
					href: interUrl,
					crossOrigin: "anonymous",
				},
				{
					rel: "preload",
					as: "font",
					type: "font/woff2",
					href: jetbrainsMonoUrl,
					crossOrigin: "anonymous",
				},
				{ rel: "stylesheet", href: stylesheet },
			],
		}
	},
	shellComponent: Document,
	component: SiteShell,
	errorComponent: RootErrorFallback,
})
