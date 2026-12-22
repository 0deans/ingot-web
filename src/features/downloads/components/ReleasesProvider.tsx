import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react"
import { fetchLiveReleases, type ReleasesPayload } from "@/features/downloads/lib/fetchLiveReleases"
import { latestRelease, previousReleases } from "@/features/downloads/releases"

export type ReleasesSource = "snapshot" | "live"

export interface ReleasesContextValue extends ReleasesPayload {
	source: ReleasesSource
}

const SNAPSHOT_VALUE: ReleasesContextValue = {
	latestRelease,
	previousReleases,
	source: "snapshot",
}

const SNAPSHOT_PAYLOAD: ReleasesPayload = {
	latestRelease,
	previousReleases,
}

const ReleasesContext = createContext<ReleasesContextValue>(SNAPSHOT_VALUE)

interface ReleasesProviderProps {
	children: ReactNode
}

export const ReleasesProvider = ({ children }: ReleasesProviderProps) => {
	const [state, setState] = useState<ReleasesContextValue>(SNAPSHOT_VALUE)

	const value = useMemo<ReleasesContextValue>(() => {
		return state
	}, [state])

	useEffect(() => {
		const controller = new AbortController()

		const sync = async () => {
			const result = await fetchLiveReleases(SNAPSHOT_PAYLOAD, controller.signal)
			if (controller.signal.aborted) {
				return
			}
			if (!result.ok) {
				if (import.meta.env.DEV) {
					console.warn("Using bundled release snapshot:", result.reason)
				}
				return
			}
			setState({
				latestRelease: result.data.latestRelease,
				previousReleases: result.data.previousReleases,
				source: "live",
			})
		}

		void sync()

		return () => {
			controller.abort()
		}
	}, [])

	return <ReleasesContext.Provider value={value}>{children}</ReleasesContext.Provider>
}

export const useReleases = (): ReleasesContextValue => {
	return useContext(ReleasesContext)
}
