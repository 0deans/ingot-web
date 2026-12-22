import type { Platform } from "@/features/downloads/releases"

export interface PlatformHints {
	uaPlatform?: string
	userAgent?: string
	legacyPlatform?: string
}

const matchPlatformToken = (value: string): Platform | null => {
	const normalized = value.trim().toLowerCase()
	if (!normalized) {
		return null
	}
	if (normalized.includes("android")) {
		return "Android"
	}
	if (normalized.includes("iphone") || normalized.includes("ipad") || normalized.includes("ipod")) {
		return null
	}
	if (normalized.includes("win")) {
		return "Windows"
	}
	if (normalized.includes("mac") || normalized.includes("darwin")) {
		return "macOS"
	}
	if (normalized.includes("linux") || normalized.includes("x11")) {
		return "Linux"
	}
	return null
}

export const detectPlatform = (hints: PlatformHints): Platform => {
	// Check userAgent first when present because Linux-based mobile devices report "Linux" in legacy platform strings.
	const candidates = [hints.uaPlatform, hints.userAgent, hints.legacyPlatform]
	for (const candidate of candidates) {
		if (!candidate) {
			continue
		}
		const matched = matchPlatformToken(candidate)
		if (matched) {
			return matched
		}
	}
	return "Windows"
}

export const readNavigatorPlatform = (): Platform => {
	if (typeof navigator === "undefined") {
		return "Windows"
	}

	let uaPlatform: string | undefined
	if (
		"userAgentData" in navigator &&
		typeof navigator.userAgentData === "object" &&
		navigator.userAgentData !== null &&
		"platform" in navigator.userAgentData &&
		typeof navigator.userAgentData.platform === "string"
	) {
		uaPlatform = navigator.userAgentData.platform
	}

	return detectPlatform({
		uaPlatform,
		userAgent: navigator.userAgent,
		legacyPlatform: navigator.platform,
	})
}
