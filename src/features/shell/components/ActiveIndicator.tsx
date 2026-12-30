import { useLayoutEffect, useRef, useState } from "react"
import { forgeEase } from "@/features/shell/components/SiteMotion"
import { cn } from "@/shared/lib/utils"

interface ActiveIndicatorProps {
	className?: string
	indicatorClassName?: string
}

const DEFAULT_THUMB_CLASS =
	"rounded-[5px] border border-amber/35 bg-[linear-gradient(180deg,#25362a_0%,#1b281f_100%)] shadow-[inset_0_1px_0_rgba(255,224,158,0.16),0_3px_10px_rgba(0,0,0,0.42)]"

const EASE_CSS = "cubic-bezier(" + forgeEase.join(",") + ")"
const MOVE_TRANSITION =
	"transform 240ms " + EASE_CSS + ", width 240ms " + EASE_CSS + ", height 240ms " + EASE_CSS

const prefersReducedMotion = () => {
	if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
		return false
	}
	return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

const measureRelativeBox = (group: HTMLElement, current: HTMLElement) => {
	let left = 0
	let top = 0
	let node: HTMLElement | null = current

	while (node && node !== group) {
		left += node.offsetLeft
		top += node.offsetTop

		const parent: Element | null = node.offsetParent
		if (!(parent instanceof HTMLElement)) {
			break
		}

		if (parent !== group) {
			left += parent.clientLeft
			top += parent.clientTop
		}
		node = parent
	}

	if (node === group) {
		return {
			left,
			top,
			width: current.offsetWidth,
			height: current.offsetHeight,
		}
	}

	const groupRect = group.getBoundingClientRect()
	const rect = current.getBoundingClientRect()
	return {
		left: rect.left - groupRect.left - group.clientLeft,
		top: rect.top - groupRect.top - group.clientTop,
		width: rect.width,
		height: rect.height,
	}
}

const ActiveIndicator = ({ className, indicatorClassName }: ActiveIndicatorProps) => {
	const ref = useRef<HTMLSpanElement>(null)
	const thumbRef = useRef<HTMLSpanElement>(null)
	const measuredRef = useRef(false)

	const [ready, setReady] = useState(false)

	useLayoutEffect(() => {
		const group = ref.current?.parentElement
		const thumb = thumbRef.current
		if (!group || !thumb) {
			return
		}

		const measure = (moving: boolean) => {
			const current = group.querySelector<HTMLElement>(
				'[aria-selected="true"],[aria-pressed="true"],[aria-current="page"]',
			)
			if (!current) {
				measuredRef.current = false
				thumb.style.opacity = "0"
				setReady(false)
				return
			}

			// Measure layout offsets instead of getBoundingClientRect so ancestor scale animations
			// (e.g. dialog enter scale) do not freeze the pill at a shrunk offset/size.
			const box = measureRelativeBox(group, current)

			const shouldAnimate = moving && measuredRef.current && !prefersReducedMotion()
			thumb.style.transition = shouldAnimate ? MOVE_TRANSITION : "none"
			thumb.style.transform = "translate3d(" + box.left + "px, " + box.top + "px, 0)"
			thumb.style.width = box.width + "px"
			thumb.style.height = box.height + "px"
			thumb.style.opacity = "1"

			if (!measuredRef.current) {
				measuredRef.current = true
				setReady(true)
			}
		}

		measure(false)

		let active = true
		let frameId = 0
		const handleResize = () => {
			cancelAnimationFrame(frameId)
			measure(false)
			frameId = requestAnimationFrame(() => {
				if (active) {
					measure(false)
				}
			})
		}

		window.addEventListener("resize", handleResize)
		if (document.fonts?.ready) {
			void document.fonts.ready.then(() => {
				if (active) {
					measure(false)
				}
			})
		}

		const changes = new MutationObserver(() => {
			measure(true)
		})
		changes.observe(group, {
			subtree: true,
			attributes: true,
			attributeFilter: ["aria-selected", "aria-pressed", "aria-current"],
		})

		if (typeof ResizeObserver === "undefined") {
			return () => {
				active = false
				cancelAnimationFrame(frameId)
				window.removeEventListener("resize", handleResize)
				changes.disconnect()
			}
		}

		const resize = new ResizeObserver(() => {
			measure(false)
		})
		for (const item of group.querySelectorAll("a,button")) {
			resize.observe(item)
		}
		resize.observe(group)

		return () => {
			active = false
			cancelAnimationFrame(frameId)
			window.removeEventListener("resize", handleResize)
			changes.disconnect()
			resize.disconnect()
		}
	}, [])

	return (
		<span
			ref={ref}
			aria-hidden="true"
			data-indicator-ready={ready ? "true" : undefined}
			className={cn("pointer-events-none absolute inset-0 -z-10", className)}
		>
			<span
				ref={thumbRef}
				className={cn("absolute top-0 left-0 opacity-0", DEFAULT_THUMB_CLASS, indicatorClassName)}
			/>
		</span>
	)
}

export default ActiveIndicator
