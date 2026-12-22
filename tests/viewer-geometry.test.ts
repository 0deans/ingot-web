import { expect, it } from "vitest"
import { coverScale, fit, zoomAt } from "@/features/preview/lib/viewerGeometry"

const size = { viewport: { width: 1000, height: 600 }, image: { width: 800, height: 400 } }

it("clamps panning to the image edges and resets to fit", () => {
	const zoomed = zoomAt(size, fit, 3, { x: 0, y: 0 })
	expect(zoomed.scale).toBe(3)

	const clamped = zoomAt(size, zoomed, 3, { x: 0, y: 0 }, { x: 5000, y: -5000 })
	expect(clamped.x).toBe(700)
	expect(clamped.y).toBe(-300)

	expect(zoomAt(size, zoomed, 0.2, { x: 100, y: 50 })).toEqual(fit)
})

it("computes a cover scale of at least 2", () => {
	expect(coverScale(size)).toBe(2)
})
