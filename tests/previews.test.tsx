// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { afterEach, expect, it } from "vitest"
import PreviewGallery from "@/features/preview/components/PreviewGallery"

afterEach(cleanup)

it("opens the remote capture via Inspect fullscreen, zooms via wheel, and switches to Android", async () => {
	render(<PreviewGallery initialScreen="remote" />)

	fireEvent.click(screen.getByRole("button", { name: "Inspect Remote Access fullscreen" }))
	const dialog = await screen.findByRole("dialog", { name: "Remote Access on Desktop" })
	expect(dialog.querySelector(".viewer-stage img")?.getAttribute("src")).toBe("/remote.webp")
	expect(document.activeElement).toBe(dialog)

	const image = screen.getByRole("button", { name: "Inspect image" })
	const zoom = screen.getByRole("button", { name: "Zoom screenshot" })

	fireEvent.wheel(image, { deltaY: -150 })
	expect(zoom.getAttribute("aria-pressed")).toBe("true")

	fireEvent.wheel(image, { deltaY: 300 })
	expect(zoom.getAttribute("aria-pressed")).toBe("false")

	fireEvent.wheel(image, { deltaY: -50, ctrlKey: true })
	expect(zoom.getAttribute("aria-pressed")).toBe("true")

	fireEvent.click(screen.getByRole("button", { name: "Android" }))
	expect(zoom.getAttribute("aria-pressed")).toBe("false")
	await waitFor(() => {
		expect(dialog.querySelector(".viewer-stage img")?.getAttribute("src")).toBe(
			"/remote-mobile.webp",
		)
	})
})
