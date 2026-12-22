import { useEffect } from "react"

const getAnchorTarget = (anchor: Element): HTMLElement | null => {
	const href = anchor.getAttribute("href")
	if (!href || !href.startsWith("#") || href.length === 1) {
		return null
	}

	let targetId = ""
	try {
		targetId = decodeURIComponent(href.slice(1))
	} catch {
		return null
	}

	return document.getElementById(targetId)
}

const getScrollBehavior = (): ScrollBehavior => {
	if (typeof window.matchMedia !== "function") {
		return "smooth"
	}

	const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
	return prefersReduced ? "auto" : "smooth"
}

// Keep reload scroll restoration instant while preserving smooth clicks on in-page hash links.
const useSmoothAnchorScroll = () => {
	useEffect(() => {
		const handleClick = (event: MouseEvent) => {
			if (event.defaultPrevented || event.button !== 0) {
				return
			}

			if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
				return
			}

			if (!(event.target instanceof Element)) {
				return
			}

			const anchor = event.target.closest('a[href^="#"]')
			if (!anchor) {
				return
			}

			const href = anchor.getAttribute("href")
			const target = getAnchorTarget(anchor)
			if (!href || !target) {
				return
			}

			event.preventDefault()

			if (window.location.hash !== href) {
				window.history.pushState(null, "", href)
			}

			target.scrollIntoView({
				behavior: getScrollBehavior(),
				block: "start",
			})
		}

		document.addEventListener("click", handleClick)
		return () => {
			document.removeEventListener("click", handleClick)
		}
	}, [])
}

export default useSmoothAnchorScroll
