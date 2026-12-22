import { writeFile, rename } from "node:fs/promises"
import { load } from "cheerio"

const base = "https://github.com/0deans/ingot/releases"
const request = async (path: string) => {
	const response = await fetch(base + path, { signal: AbortSignal.timeout(20000) })
	if (!response.ok) {
		throw new Error("Release request failed for " + path + ": " + response.status)
	}
	return response
}

const latestResponse = await request("/latest")
const latest = new URL(latestResponse.url).pathname.split("/").pop()
await latestResponse.body?.cancel()
const versions = new Map<string, string>()
for (let page = 1; ; page++) {
	const response = await request("?page=" + page)
	const html = load(await response.text())
	const entries = html("section").has("a[href*='/releases/tag/']").toArray()
	if (!entries.length) {
		throw new Error("No release entries on page " + page)
	}
	for (const entry of entries) {
		const section = html(entry)
		const link = section.find("a[href*='/releases/tag/']").first().attr("href")
		const tag = link?.split("/").pop()
		if (!tag) {
			throw new Error("Missing release tag")
		}
		if (!/^v?\d+\.\d+\.\d+([.-][\w.-]+)?$/.test(tag)) {
			console.info("Skipping non-launcher tag", tag)
			continue
		}
		const published = section.find("relative-time").first().attr("datetime")
		if (!published || !Number.isFinite(Date.parse(published))) {
			throw new Error("Invalid publication date for " + tag)
		}
		versions.set(tag, published)
	}
	if (!html("a[rel=next]").length) {
		break
	}
}
if (!latest || !versions.has(latest)) {
	throw new Error("Latest release missing from archive")
}
const releases = []
for (const [tag, date] of versions) {
	const response = await request("/expanded_assets/" + tag)
	const html = load(await response.text())
	const prefix = "/0deans/ingot/releases/download/" + tag + "/"
	const links = html("a[href]").toArray()
	const files: string[] = []
	for (const link of links) {
		const href = html(link).attr("href")
		if (!href?.startsWith(prefix)) {
			continue
		}
		const file = decodeURIComponent(href.slice(prefix.length))
		if (/\.(exe|msi|dmg|deb|rpm|appimage|apk|zip)$/i.test(file) && !file.includes("/")) {
			files.push(file)
		}
	}
	if (!html("a[href*='/archive/']").length && !files.length) {
		throw new Error("Unexpected asset response for " + tag)
	}
	console.info(tag, files.length)
	releases.push({ tag, date, files })
}
if (
	!releases.find((release) => {
		return release.tag === latest
	})?.files.length
) {
	throw new Error("Latest release has no installers")
}
const snapshot = JSON.stringify({ latest, releases }, null, 2)
await writeFile("src/features/downloads/releases.json.tmp", snapshot + "\n")
await rename("src/features/downloads/releases.json.tmp", "src/features/downloads/releases.json")
