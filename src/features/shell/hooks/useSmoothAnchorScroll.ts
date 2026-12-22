import { useEffect } from "react"

const extractSamePageHash = (href: string | null): string | null => {
	if (!href) {
		return null
	}

	if (href.startsWith("#")) {
		return href.length > 1 ? href : null
	}

	if (href.startsWith("/#") && window.location.pathname === "/") {
		return href.length > 2 ? href.slice(1) : null
	}

	return null
}

const getAnchorTarget = (hash: string): HTMLElement | null => {
	let targetId = ""
	try {
		targetId = decodeURIComponent(hash.slice(1))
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

			const anchor = event.target.closest('a[href^="#"], a[href^="/#"]')
			if (!anchor) {
				return
			}

			const hash = extractSamePageHash(anchor.getAttribute("href"))
			if (!hash) {
				return
			}

			const target = getAnchorTarget(hash)
			if (!target) {
				return
			}

			event.preventDefault()

			if (window.location.hash !== hash) {
				window.history.pushState(null, "", hash)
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
