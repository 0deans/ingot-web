import { animate, useMotionValue, useReducedMotion } from "motion/react"
import { useEffect } from "react"
import type { ScreenId } from "@/features/preview/screens"

export const useScreenBlend = (selected: ScreenId) => {
	const play = useMotionValue(selected === "play" ? 1 : 0)
	const servers = useMotionValue(selected === "servers" ? 1 : 0)
	const appearance = useMotionValue(selected === "appearance" ? 1 : 0)
	const remote = useMotionValue(selected === "remote" ? 1 : 0)
	const reduced = useReducedMotion()

	useEffect(() => {
		const layers = { play, servers, appearance, remote }
		const target = layers[selected]
		if (target.get() === 1) {
			return
		}
		const outgoing = Object.values(layers).filter((layer) => {
			return layer !== target
		})
		const weights = outgoing.map((layer) => {
			return { layer, start: layer.get() }
		})
		// All device frames share one blend so interrupted rapid switches stay synchronized.
		const transition = animate(0, 1, {
			duration: reduced ? 0 : 0.18,
			ease: "easeOut",
			onUpdate: (progress) => {
				let remaining = 0
				for (const { layer, start } of weights) {
					const opacity = start * (1 - progress)
					layer.set(opacity)
					remaining += opacity
				}
				target.set(1 - remaining)
			},
		})
		return () => {
			transition.stop()
		}
	}, [selected, play, servers, appearance, remote, reduced])

	return { play, servers, appearance, remote }
}
