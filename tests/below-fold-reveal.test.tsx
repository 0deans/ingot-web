// @vitest-environment jsdom
import { act, cleanup, render } from "@testing-library/react"
import { domAnimation, LazyMotion, m } from "motion/react"
import { afterEach, describe, expect, it } from "vitest"
import { useBelowFoldReveal } from "@/shared/hooks/useBelowFoldReveal"

const RevealHarness = () => {
	const reveal = useBelowFoldReveal<HTMLDivElement>()
	return (
		<LazyMotion features={domAnimation} strict>
			<m.div
				ref={reveal.ref}
				data-phase={reveal.phase}
				initial={false}
				animate={reveal.animate}
				variants={{
					hidden: { opacity: 0, y: 12 },
					visible: { opacity: 1, y: 0 },
				}}
			>
				Section content
			</m.div>
		</LazyMotion>
	)
}

describe("useBelowFoldReveal", () => {
	const originalIO = globalThis.IntersectionObserver
	const originalInnerHeight = window.innerHeight

	afterEach(() => {
		cleanup()
		globalThis.IntersectionObserver = originalIO
		Object.defineProperty(window, "innerHeight", {
			configurable: true,
			value: originalInnerHeight,
		})
	})

	it("stays visible with no hidden phase when already inside the viewport", () => {
		Object.defineProperty(window, "innerHeight", { configurable: true, value: 800 })

		let observerCreated = false
		class MockIO implements IntersectionObserver {
			readonly root: Element | Document | null = null
			readonly rootMargin = "0px"
			readonly scrollMargin = "0px"
			readonly thresholds: readonly number[] = [0]
			constructor() {
				observerCreated = true
			}
			observe = () => {}
			unobserve = () => {}
			disconnect = () => {}
			takeRecords = (): IntersectionObserverEntry[] => {
				return []
			}
		}
		globalThis.IntersectionObserver = MockIO

		const { getByText } = render(<RevealHarness />)
		const el = getByText("Section content")
		expect(el.getAttribute("data-phase")).toBe("idle")
		expect(observerCreated).toBe(false)
	})

	it("arms hidden state when strictly below the viewport and reveals on intersection", () => {
		Object.defineProperty(window, "innerHeight", { configurable: true, value: 800 })

		const originalGetRect = HTMLElement.prototype.getBoundingClientRect
		HTMLElement.prototype.getBoundingClientRect = () => {
			return {
				x: 0,
				y: 1200,
				top: 1200,
				left: 0,
				width: 100,
				height: 100,
				right: 100,
				bottom: 1300,
				toJSON: () => {
					return {}
				},
			}
		}

		let triggerIntersect: (() => void) | null = null
		class MockIO implements IntersectionObserver {
			readonly root: Element | Document | null = null
			readonly rootMargin = "0px"
			readonly scrollMargin = "0px"
			readonly thresholds: readonly number[] = [0]
			private readonly callback: IntersectionObserverCallback
			constructor(callback: IntersectionObserverCallback) {
				this.callback = callback
			}
			observe = (target: Element) => {
				triggerIntersect = () => {
					this.callback(
						[
							{
								isIntersecting: true,
								target,
								boundingClientRect: target.getBoundingClientRect(),
								intersectionRatio: 1,
								intersectionRect: target.getBoundingClientRect(),
								rootBounds: null,
								time: 0,
							},
						],
						this,
					)
				}
			}
			unobserve = () => {}
			disconnect = () => {}
			takeRecords = (): IntersectionObserverEntry[] => {
				return []
			}
		}
		globalThis.IntersectionObserver = MockIO

		try {
			const { getByText } = render(<RevealHarness />)
			const el = getByText("Section content")
			expect(el.getAttribute("data-phase")).toBe("hidden")

			act(() => {
				triggerIntersect?.()
			})
			expect(el.getAttribute("data-phase")).toBe("visible")
		} finally {
			HTMLElement.prototype.getBoundingClientRect = originalGetRect
		}
	})
})
