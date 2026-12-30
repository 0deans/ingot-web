import { useReducedMotion, type Transition } from "motion/react"
import { useLayoutEffect, useRef, useState } from "react"

export type RevealPhase = "idle" | "hidden" | "visible"

const INSTANT_RESET: Transition = { duration: 0 }

interface UseBelowFoldRevealOptions {
	rootMargin?: string
}

/**
 * Keeps SSR HTML visible (opacity: 1) so slow connections never show blank sections before
 * hydration. After hydration, elements still below the viewport opt into the opacity/transform
 * reveal when scrolled into view; elements already in or above the viewport stay visible with
 * zero flash.
 */
export const useBelowFoldReveal = <T extends HTMLElement = HTMLDivElement>(
	options?: UseBelowFoldRevealOptions,
) => {
	const rootMargin = options?.rootMargin
	const ref = useRef<T>(null)
	const reduced = useReducedMotion()

	const [phase, setPhase] = useState<RevealPhase>("idle")

	useLayoutEffect(() => {
		if (reduced) {
			return
		}
		const node = ref.current
		if (!node || typeof IntersectionObserver === "undefined") {
			return
		}
		if (node.getBoundingClientRect().top < window.innerHeight) {
			return
		}

		setPhase("hidden")

		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						setPhase("visible")
						observer.disconnect()
						break
					}
				}
			},
			{ threshold: 0, rootMargin },
		)

		observer.observe(node)

		return () => {
			observer.disconnect()
		}
	}, [reduced, rootMargin])

	const resolveTransition = (visibleTransition: Transition): Transition => {
		return phase === "hidden" ? INSTANT_RESET : visibleTransition
	}

	return {
		ref,
		phase,
		isHidden: phase === "hidden",
		animate: phase === "idle" ? undefined : phase,
		resolveTransition,
	}
}
