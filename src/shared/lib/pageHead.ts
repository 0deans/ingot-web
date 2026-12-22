import {
	GITHUB_LATEST_RELEASE_URL,
	GITHUB_REPO_URL,
	normalizeSiteUrl,
	OG_IMAGE_ALT,
	OG_IMAGE_HEIGHT,
	OG_IMAGE_PATH,
	OG_IMAGE_WIDTH,
	resolveAbsoluteUrl,
	SITE_AUTHOR,
	SITE_LICENSE_URL,
	SITE_NAME,
	SITE_URL,
} from "@/shared/lib/siteMeta"

export interface PageHeadOptions {
	path?: string
	softwareVersion?: string
	siteUrl?: string | null
}

const buildStructuredData = (
	description: string,
	imageUrl: string,
	canonicalUrl: string | null,
	softwareVersion: string | undefined,
) => {
	const softwareApp: Record<string, unknown> = {
		"@type": "SoftwareApplication",
		name: SITE_NAME,
		description,
		applicationCategory: "GameApplication",
		operatingSystem: "Windows, macOS, Linux, Android",
		isAccessibleForFree: true,
		license: SITE_LICENSE_URL,
		sameAs: GITHUB_REPO_URL,
		downloadUrl: GITHUB_LATEST_RELEASE_URL,
		author: {
			"@type": "Person",
			name: SITE_AUTHOR,
			url: "https://github.com/" + SITE_AUTHOR,
		},
		offers: {
			"@type": "Offer",
			price: "0",
			priceCurrency: "USD",
		},
	}

	if (softwareVersion) {
		softwareApp.softwareVersion = softwareVersion
	}

	if (!canonicalUrl) {
		return {
			"@context": "https://schema.org",
			"@graph": [softwareApp],
		}
	}

	softwareApp["@id"] = canonicalUrl + "#software"
	softwareApp.url = canonicalUrl
	softwareApp.image = imageUrl

	const website: Record<string, unknown> = {
		"@type": "WebSite",
		"@id": canonicalUrl + "#website",
		name: SITE_NAME,
		url: canonicalUrl,
	}

	return {
		"@context": "https://schema.org",
		"@graph": [website, softwareApp],
	}
}

export const pageHead = (title: string, description: string, options: PageHeadOptions = {}) => {
	const path = options.path ?? "/"
	const resolvedSiteUrl =
		options.siteUrl === undefined ? SITE_URL : normalizeSiteUrl(options.siteUrl ?? undefined)
	const canonicalUrl = resolvedSiteUrl ? resolveAbsoluteUrl(path, resolvedSiteUrl) : null
	const imageUrl = resolveAbsoluteUrl(OG_IMAGE_PATH, resolvedSiteUrl)

	const meta = [
		{ title },
		{ name: "description", content: description },
		{ name: "robots", content: "index, follow, max-image-preview:large" },
		{ name: "application-name", content: SITE_NAME },
		{ name: "author", content: SITE_AUTHOR },
		{ property: "og:type", content: "website" },
		{ property: "og:site_name", content: SITE_NAME },
		{ property: "og:locale", content: "en_US" },
		{ property: "og:title", content: title },
		{ property: "og:description", content: description },
		...(canonicalUrl ? [{ property: "og:url", content: canonicalUrl }] : []),
		{ property: "og:image", content: imageUrl },
		{ property: "og:image:type", content: "image/jpeg" },
		{ property: "og:image:width", content: String(OG_IMAGE_WIDTH) },
		{ property: "og:image:height", content: String(OG_IMAGE_HEIGHT) },
		{ property: "og:image:alt", content: OG_IMAGE_ALT },
		{ name: "twitter:card", content: "summary_large_image" },
		{ name: "twitter:title", content: title },
		{ name: "twitter:description", content: description },
		{ name: "twitter:image", content: imageUrl },
		{ name: "twitter:image:alt", content: OG_IMAGE_ALT },
	]

	const links = canonicalUrl ? [{ rel: "canonical", href: canonicalUrl }] : []
	const structuredData = buildStructuredData(
		description,
		imageUrl,
		canonicalUrl,
		options.softwareVersion,
	)

	return {
		meta,
		links,
		scripts: [
			{
				type: "application/ld+json",
				children: JSON.stringify(structuredData),
			},
		],
	}
}
