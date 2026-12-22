// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"
import useSmoothAnchorScroll from "@/features/shell/hooks/useSmoothAnchorScroll"

const AnchorHarness = () => {
	useSmoothAnchorScroll()

	return (
		<div>
			<a href="#preview">Jump to preview</a>
			<a href="/#preview">Root jump to preview</a>
			<a href="#missing">Missing target</a>
			<a href="#">Empty hash</a>
			<section id="preview">Preview section</section>
		</div>
	)
}

const originalMatchMedia = window.matchMedia
const originalScrollIntoView = HTMLElement.prototype.scrollIntoView

afterEach(() => {
	cleanup()
	window.history.replaceState(null, "", "/")
	window.matchMedia = originalMatchMedia
	HTMLElement.prototype.scrollIntoView = originalScrollIntoView
	vi.restoreAllMocks()
})

describe("useSmoothAnchorScroll", () => {
	it("smooth-scrolls matching hash links and updates the URL hash", () => {
		const scrollIntoView = vi.fn()
		HTMLElement.prototype.scrollIntoView = scrollIntoView
		window.matchMedia = vi.fn().mockImplementation((query: string) => {
			return {
				matches: false,
				media: query,
				onchange: null,
				addListener: vi.fn(),
				removeListener: vi.fn(),
				addEventListener: vi.fn(),
				removeEventListener: vi.fn(),
				dispatchEvent: vi.fn(),
			}
		})

		render(<AnchorHarness />)
		fireEvent.click(screen.getByRole("link", { name: "Jump to preview" }))

		expect(scrollIntoView).toHaveBeenCalledWith({ behavior: "smooth", block: "start" })
		expect(window.location.hash).toBe("#preview")
	})

	it("uses auto scroll when reduced motion is preferred", () => {
		const scrollIntoView = vi.fn()
		HTMLElement.prototype.scrollIntoView = scrollIntoView
		window.matchMedia = vi.fn().mockImplementation((query: string) => {
			return {
				matches: query === "(prefers-reduced-motion: reduce)",
				media: query,
				onchange: null,
				addListener: vi.fn(),
				removeListener: vi.fn(),
				addEventListener: vi.fn(),
				removeEventListener: vi.fn(),
				dispatchEvent: vi.fn(),
			}
		})

		render(<AnchorHarness />)
		fireEvent.click(screen.getByRole("link", { name: "Jump to preview" }))

		expect(scrollIntoView).toHaveBeenCalledWith({ behavior: "auto", block: "start" })
	})

	it("ignores modified clicks, missing targets, and empty hashes", () => {
		const scrollIntoView = vi.fn()
		HTMLElement.prototype.scrollIntoView = scrollIntoView

		render(<AnchorHarness />)
		fireEvent.click(screen.getByRole("link", { name: "Jump to preview" }), { ctrlKey: true })
		fireEvent.click(screen.getByRole("link", { name: "Missing target" }))
		fireEvent.click(screen.getByRole("link", { name: "Empty hash" }))

		expect(scrollIntoView).not.toHaveBeenCalled()
		expect(window.location.hash).toBe("")
	})

	it("smooth-scrolls root-relative hash links on / and lets them navigate from other paths", () => {
		const scrollIntoView = vi.fn()
		HTMLElement.prototype.scrollIntoView = scrollIntoView
		window.matchMedia = vi.fn().mockImplementation((query: string) => {
			return {
				matches: false,
				media: query,
				onchange: null,
				addListener: vi.fn(),
				removeListener: vi.fn(),
				addEventListener: vi.fn(),
				removeEventListener: vi.fn(),
				dispatchEvent: vi.fn(),
			}
		})

		render(<AnchorHarness />)
		fireEvent.click(screen.getByRole("link", { name: "Root jump to preview" }))

		expect(scrollIntoView).toHaveBeenCalledWith({ behavior: "smooth", block: "start" })
		expect(window.location.hash).toBe("#preview")

		scrollIntoView.mockClear()
		window.history.replaceState(null, "", "/missing")
		const allowed = fireEvent.click(screen.getByRole("link", { name: "Root jump to preview" }))

		expect(allowed).toBe(true)
		expect(scrollIntoView).not.toHaveBeenCalled()
	})
})
