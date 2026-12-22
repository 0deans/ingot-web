import { useSyncExternalStore } from "react"
import { readNavigatorPlatform } from "@/features/downloads/lib/detectPlatform"
import type { Platform } from "@/features/downloads/releases"

const subscribe = () => {
	return () => {}
}

const getServerSnapshot = (): Platform => {
	return "Windows"
}

export const useDetectedPlatform = (): Platform => {
	return useSyncExternalStore(subscribe, readNavigatorPlatform, getServerSnapshot)
}
