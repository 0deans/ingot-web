import { existsSync, mkdirSync, writeFileSync } from "node:fs"
import { resolve } from "node:path"
import { fileURLToPath, URL } from "node:url"
import type { Plugin } from "vite"

export const normalizeOriginUrl = (rawUrl: string | undefined): string | null => {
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

export const robotsSitemapPlugin = (siteUrl: string | null): Plugin => {
  return {
    name: "ingot-robots-sitemap",
    apply: "build",
    closeBundle() {
      if (!siteUrl) {
        return
      }

      const outDir = fileURLToPath(new URL("../dist/client", import.meta.url))
      if (!existsSync(outDir)) {
        mkdirSync(outDir, { recursive: true })
      }

      const robots = `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`
      writeFileSync(resolve(outDir, "robots.txt"), robots, "utf8")
    },
  }
}
