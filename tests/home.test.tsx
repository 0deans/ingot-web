// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { afterEach, expect, it } from "vitest"
import ReleaseArchiveDialog from "@/features/downloads/components/ReleaseArchiveDialog"
import PlatformDownloadBox from "@/features/home/components/PlatformDownloadBox"
import PreviewGallery from "@/features/preview/components/PreviewGallery"

afterEach(cleanup)

it("switches platforms in the hero download box and links to each platform installer", () => {
	render(<PlatformDownloadBox />)
	fireEvent.click(screen.getByRole("tab", { name: "Windows" }))
	const windowsDownload = screen.getByRole("link", { name: "Download" })
	expect(windowsDownload.getAttribute("href")).toMatch(
		/releases\/download\/v[\d.]+\/Ingot_.*-setup\.exe$/i,
	)

	fireEvent.click(screen.getByRole("tab", { name: "Android" }))
	const androidDownload = screen.getByRole("link", { name: "Download" })
	expect(androidDownload.getAttribute("href")).toMatch(/_(aarch64|universal)\.apk$/i)
})

it("loads alternate installers when the formats menu is opened", async () => {
	render(<PlatformDownloadBox />)
	fireEvent.click(screen.getByRole("tab", { name: "Windows" }))
	expect(screen.queryByRole("link", { name: /MSI/ })).toBeNull()
	fireEvent.click(screen.getByRole("button", { name: /Other formats/ }))
	const installer = await screen.findByRole("link", { name: /MSI/ })
	expect(installer.getAttribute("href")).toMatch(/\.msi$/i)
})

it("filters published releases inside the archive dialog", async () => {
	render(<ReleaseArchiveDialog trigger={<span>Browse all releases</span>} />)
	fireEvent.click(screen.getByRole("button", { name: "Browse all releases" }))
	await screen.findByRole("dialog", { name: "Release archive" })

	fireEvent.click(screen.getByRole("tab", { name: "Android" }))
	const search = screen.getByRole("searchbox", { name: "Find a version" })
	fireEvent.change(search, { target: { value: "0.5.10" } })
	expect(screen.getByText("No Android build")).toBeDefined()

	fireEvent.click(screen.getByRole("tab", { name: "Linux" }))
	const oldDeb = screen.getByRole("link", { name: "Download v0.5.10 Linux DEB" })
	expect(oldDeb.getAttribute("href")).toContain("/v0.5.10/Ingot_0.5.10_amd64.deb")

	fireEvent.change(search, { target: { value: "missing" } })
	expect(screen.getByRole("status").textContent).toContain("No versions match")
})

it("only requests screenshots for visited tabs, including a non-default initial tab", () => {
	const { container } = render(<PreviewGallery initialScreen="servers" />)
	const sources = () => {
		return Array.from(container.querySelectorAll("button img"), (image) => {
			return image.getAttribute("src")
		})
	}
	expect(sources()).toEqual(["/servers.webp", "/servers-mobile.webp"])
	const [desktop, phone] = container.querySelectorAll<HTMLImageElement>("button img")
	expect(desktop?.srcset).toContain("/responsive/servers-640.webp 640w")
	expect(phone?.srcset).toContain("/responsive/servers-mobile-120.webp 120w")
	fireEvent.click(screen.getByRole("tab", { name: "Library" }))
	expect(sources()).toEqual([
		"/play.webp",
		"/servers.webp",
		"/play-mobile.webp",
		"/servers-mobile.webp",
	])
})

it("switches both preview frames together and opens the zoomable screenshot dialog", async () => {
	render(<PreviewGallery />)
	fireEvent.click(screen.getByRole("tab", { name: "Servers" }))
	expect(screen.getByRole("button", { name: "Enlarge Servers on Desktop" })).toBeDefined()

	fireEvent.click(screen.getByRole("button", { name: "Enlarge Servers on Android" }))
	const dialog = await screen.findByRole("dialog", { name: "Servers on Android" })
	expect(dialog.querySelector("img")?.getAttribute("src")).toBe("/servers-mobile.webp")
	expect(dialog.querySelector("img")?.hasAttribute("srcset")).toBe(false)

	fireEvent.click(screen.getByRole("button", { name: "Next screenshot" }))
	await waitFor(() => {
		expect(screen.getByRole("dialog", { name: "Appearance on Android" })).toBeDefined()
	})

	fireEvent.click(screen.getByRole("button", { name: "Desktop" }))
	await waitFor(() => {
		expect(screen.getByRole("dialog", { name: "Appearance on Desktop" })).toBeDefined()
	})

	fireEvent.keyDown(dialog, { key: "ArrowLeft" })
	await waitFor(() => {
		expect(dialog.querySelector("img")?.getAttribute("src")).toBe("/servers.webp")
	})

	const zoom = screen.getByRole("button", { name: "Zoom screenshot" })
	fireEvent.click(zoom)
	expect(zoom.getAttribute("aria-pressed")).toBe("true")

	fireEvent.click(screen.getByRole("button", { name: "Close preview" }))
	await waitFor(() => {
		expect(dialog.isConnected).toBe(false)
	})

	fireEvent.click(screen.getByRole("button", { name: "Enlarge Servers on Android" }))
	const reopened = await screen.findByRole("button", { name: "Zoom screenshot" })
	expect(reopened.getAttribute("aria-pressed")).toBe("false")
})

it("keeps both device previews on the final tab during rapid switches", () => {
	render(<PreviewGallery />)
	for (const name of ["Servers", "Appearance", "Remote Access", "Library", "Appearance"]) {
		fireEvent.click(screen.getByRole("tab", { name }))
	}
	expect(screen.getByRole("tab", { selected: true }).textContent).toBe("Appearance")
	expect(screen.getByRole("button", { name: "Enlarge Appearance on Desktop" })).toBeDefined()
	expect(screen.getByRole("button", { name: "Enlarge Appearance on Android" })).toBeDefined()
})

it("selects the visitor platform from userAgent and allows manual override", () => {
	const originalUserAgent = navigator.userAgent
	Object.defineProperty(navigator, "userAgent", {
		value: "Mozilla/5.0 (X11; Linux x86_64)",
		configurable: true,
	})
	try {
		render(<PlatformDownloadBox />)
		expect(screen.getByRole("tab", { name: "Linux" }).getAttribute("aria-selected")).toBe("true")
		expect(screen.getByRole("link", { name: "Download" }).getAttribute("href")).toMatch(
			/\.AppImage$/i,
		)

		fireEvent.click(screen.getByRole("tab", { name: "macOS" }))
		expect(screen.getByRole("tab", { name: "macOS" }).getAttribute("aria-selected")).toBe("true")
		expect(screen.getByRole("link", { name: "Download" }).getAttribute("href")).toMatch(/\.dmg$/i)
	} finally {
		Object.defineProperty(navigator, "userAgent", {
			value: originalUserAgent,
			configurable: true,
		})
	}
})
