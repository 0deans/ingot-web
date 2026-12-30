// @vitest-environment jsdom
import { cleanup, render } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"
import ActiveIndicator from "@/features/shell/components/ActiveIndicator"

const defineMetric = (element: HTMLElement, key: string, value: unknown) => {
	Object.defineProperty(element, key, {
		configurable: true,
		get: () => {
			return value
		},
	})
}

const createRect = (left: number, top: number, width: number, height: number): DOMRect => {
	return {
		x: left,
		y: top,
		left,
		top,
		width,
		height,
		right: left + width,
		bottom: top + height,
		toJSON: () => {
			return {}
		},
	}
}

describe("ActiveIndicator", () => {
	afterEach(() => {
		cleanup()
		vi.restoreAllMocks()
	})

	it("uses unscaled layout offsets when ancestor transform shrinks bounding rects", () => {
		const { container } = render(
			<div data-testid="scaled-group" className="relative">
				<button
					type="button"
					aria-selected="true"
					ref={(el) => {
						if (!el || !el.parentElement) {
							return
						}
						const parent = el.parentElement
						defineMetric(parent, "clientLeft", 1)
						defineMetric(parent, "clientTop", 1)
						vi.spyOn(parent, "getBoundingClientRect").mockReturnValue(
							createRect(100, 100, 288, 38.4),
						)

						defineMetric(el, "offsetParent", parent)
						defineMetric(el, "offsetLeft", 200)
						defineMetric(el, "offsetTop", 4)
						defineMetric(el, "offsetWidth", 80)
						defineMetric(el, "offsetHeight", 30)
						vi.spyOn(el, "getBoundingClientRect").mockReturnValue(
							createRect(100 + 201 * 0.96, 100 + 5 * 0.96, 80 * 0.96, 30 * 0.96),
						)
					}}
				>
					Android
				</button>
				<ActiveIndicator />
			</div>,
		)

		const indicator = container.querySelector<HTMLElement>("[data-indicator-ready]")
		const thumb = indicator?.firstElementChild

		if (!(thumb instanceof HTMLElement)) {
			throw new Error("Expected ActiveIndicator thumb element to be present")
		}

		expect(thumb.style.transform).toBe("translate3d(200px, 4px, 0px)")
		expect(thumb.style.width).toBe("80px")
		expect(thumb.style.height).toBe("30px")
		expect(thumb.style.opacity).toBe("1")
	})
})
