export const SITE_NAME = "Ingot"
export const SITE_TITLE = "Ingot – Open-Source Minecraft Launcher & Server Host"
export const SITE_DESCRIPTION =
	"Free, open-source Minecraft launcher and server host for Windows, macOS, Linux, and Android. Launch Java, Horizon, and Bedrock setups and host ten server cores."
export const SITE_AUTHOR = "0deans"
export const SITE_LICENSE_URL = "https://www.gnu.org/licenses/gpl-3.0.html"
export const GITHUB_REPO_URL = "https://github.com/0deans/ingot"
export const GITHUB_LATEST_RELEASE_URL = "https://github.com/0deans/ingot/releases/latest"

export const OG_IMAGE_PATH = "/og-image.jpg"
export const OG_IMAGE_WIDTH = 1200
export const OG_IMAGE_HEIGHT = 630
export const OG_IMAGE_ALT =
	"Ingot pixel-art forge scene with Windows, macOS, Linux, and Android support"

export const normalizeSiteUrl = (rawUrl: string | undefined): string | null => {
	const trimmed = rawUrl?.trim()
	if (!trimmed) {
		return null
	}

	let parsed: URL
	try {
		parsed = new URL(trimmed)
	} catch {
		return null
	}

	if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
		return null
	}

	return parsed.origin + parsed.pathname.replace(/\/+$/, "")
}

export const SITE_URL = normalizeSiteUrl(import.meta.env.VITE_SITE_URL)

export const resolveAbsoluteUrl = (path: string, siteUrl: string | null = SITE_URL): string => {
	if (!siteUrl) {
		return path
	}
	const normalizedPath = path.startsWith("/") ? path : "/" + path
	return siteUrl + normalizedPath
}
