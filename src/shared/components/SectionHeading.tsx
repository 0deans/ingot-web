import { m, useReducedMotion } from "motion/react"
import { forgeEase } from "@/features/shell/components/SiteMotion"
import { cn } from "@/shared/lib/utils"

interface SectionHeadingProps {
	eyebrow: string
	title: string
	description?: string
	accent?: "amber" | "emerald"
	className?: string
}

const SectionHeading = ({
	eyebrow,
	title,
	description,
	accent = "amber",
	className,
}: SectionHeadingProps) => {
	const reduced = useReducedMotion()

	const labelClass = accent === "emerald" ? "text-emerald-glow" : "text-amber"
	const initial = reduced ? false : { opacity: 0, y: 12 }
	const duration = reduced ? 0 : 0.38

	return (
		<div className={cn("space-y-3", className)}>
			<m.p
				initial={initial}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ once: true, amount: "some" }}
				transition={{ duration, ease: forgeEase }}
				className={cn("font-pixel text-xs tracking-[0.14em] uppercase", labelClass)}
			>
				{eyebrow}
			</m.p>
			<m.h2
				initial={initial}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ once: true, amount: "some" }}
				transition={{ duration, delay: reduced ? 0 : 0.06, ease: forgeEase }}
				className="display-crisp text-4xl leading-[0.98] text-balance text-cream sm:text-5xl lg:text-6xl"
			>
				{title}
			</m.h2>
			{description && (
				<m.p
					initial={initial}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, amount: "some" }}
					transition={{ duration, delay: reduced ? 0 : 0.12, ease: forgeEase }}
					className="max-w-2xl text-base leading-relaxed text-sage sm:text-lg"
				>
					{description}
				</m.p>
			)}
		</div>
	)
}

export default SectionHeading
