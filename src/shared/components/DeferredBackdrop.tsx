import { useInView } from "motion/react"
import { Suspense, useRef, type ReactNode } from "react"
import { cn } from "@/shared/lib/utils"

interface DeferredBackdropProps {
	children: ReactNode
	className: string
}

const DeferredBackdrop = ({ children, className }: DeferredBackdropProps) => {
	const region = useRef<HTMLDivElement>(null)
	const nearby = useInView(region, { once: true, margin: "900px 0px" })

	return (
		<div
			ref={region}
			aria-hidden="true"
			className={cn("pointer-events-none absolute inset-0", className)}
		>
			{nearby && <Suspense fallback={null}>{children}</Suspense>}
		</div>
	)
}

export default DeferredBackdrop
