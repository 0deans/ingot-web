import { describe, expect, it } from "vitest"
import { pageHead } from "@/shared/lib/pageHead"
import { normalizeSiteUrl, SITE_DESCRIPTION, SITE_TITLE } from "@/shared/lib/siteMeta"

describe("SEO metadata", () => {
	it("normalizes valid site origins and rejects empty or invalid values", () => {
		expect(normalizeSiteUrl(undefined)).toBeNull()
		expect(normalizeSiteUrl("")).toBeNull()
		expect(normalizeSiteUrl("not-a-url")).toBeNull()
		expect(normalizeSiteUrl("ftp://example.com")).toBeNull()
		expect(normalizeSiteUrl("https://ingot.example.com///")).toBe("https://ingot.example.com")
	})

	it("omits canonical and og:url when no site URL is configured", () => {
		const head = pageHead(SITE_TITLE, SITE_DESCRIPTION, {
			siteUrl: null,
			softwareVersion: "v0.6.14",
		})

		expect(head.links).toEqual([])
		expect(
			head.meta.some((entry) => {
				return "property" in entry && entry.property === "og:url"
			}),
		).toBe(false)
		const ogImage = head.meta.find((entry) => {
			return "property" in entry && entry.property === "og:image"
		})
		expect(ogImage && "content" in ogImage ? ogImage.content : null).toBe("/og-image.jpg")
		expect(head.scripts[0]?.type).toBe("application/ld+json")
		const data = JSON.parse(head.scripts[0]?.children ?? "{}")
		expect(Array.isArray(data["@graph"])).toBe(true)
		expect(data["@graph"]).toHaveLength(1)
		const app = data["@graph"][0]
		expect(app["@type"]).toBe("SoftwareApplication")
		expect(app.softwareVersion).toBe("v0.6.14")
		expect(app.sameAs).toBe("https://github.com/0deans/ingot")
		expect(app.codeRepository).toBeUndefined()
		expect(app.url).toBeUndefined()
	})

	it("emits canonical, og:url, and absolute social/schema URLs when site URL is configured", () => {
		const head = pageHead(SITE_TITLE, SITE_DESCRIPTION, {
			path: "/",
			siteUrl: "https://ingot.example.com/",
			softwareVersion: "v0.6.14",
		})

		expect(head.links).toEqual([{ rel: "canonical", href: "https://ingot.example.com/" }])
		const ogUrl = head.meta.find((entry) => {
			return "property" in entry && entry.property === "og:url"
		})
		const ogImage = head.meta.find((entry) => {
			return "property" in entry && entry.property === "og:image"
		})
		const twitterImage = head.meta.find((entry) => {
			return "name" in entry && entry.name === "twitter:image"
		})
		expect(ogUrl && "content" in ogUrl ? ogUrl.content : null).toBe("https://ingot.example.com/")
		expect(ogImage && "content" in ogImage ? ogImage.content : null).toBe(
			"https://ingot.example.com/og-image.jpg",
		)
		expect(twitterImage && "content" in twitterImage ? twitterImage.content : null).toBe(
			"https://ingot.example.com/og-image.jpg",
		)
		const data = JSON.parse(head.scripts[0]?.children ?? "{}")
		expect(Array.isArray(data["@graph"])).toBe(true)
		expect(data["@graph"]).toHaveLength(2)
		expect(data["@graph"][0]["@type"]).toBe("WebSite")
		expect(data["@graph"][0].name).toBe("Ingot")
		expect(data["@graph"][0].url).toBe("https://ingot.example.com/")
		const app = data["@graph"][1]
		expect(app["@type"]).toBe("SoftwareApplication")
		expect(app.sameAs).toBe("https://github.com/0deans/ingot")
		expect(app.codeRepository).toBeUndefined()
		expect(app.url).toBe("https://ingot.example.com/")
		expect(app.image).toBe("https://ingot.example.com/og-image.jpg")
	})
})
