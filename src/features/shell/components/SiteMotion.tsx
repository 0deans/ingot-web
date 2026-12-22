import { createLink } from "@tanstack/react-router"
import { domAnimation, LazyMotion, m, MotionConfig, useReducedMotion } from "motion/react"
import type { ReactNode } from "react"

export const MotionLink = createLink(m.a)
export const brandTilt = { hover: { rotate: -8 } }
export const forgeEase = [0.22, 1, 0.36, 1] as const

interface SiteMotionProps {
	children: ReactNode
}

const SiteMotion = ({ children }: SiteMotionProps) => {
	const reduced = useReducedMotion()

	return (
		<LazyMotion features={domAnimation} strict>
			<MotionConfig
				reducedMotion="user"
				transition={{ duration: reduced ? 0 : 0.22, ease: forgeEase }}
			>
				{children}
			</MotionConfig>
		</LazyMotion>
	)
}

export default SiteMotion
