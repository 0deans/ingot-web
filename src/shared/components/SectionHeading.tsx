import { m } from "motion/react"
import { forgeEase } from "@/features/shell/components/SiteMotion"
import { useBelowFoldReveal } from "@/shared/hooks/useBelowFoldReveal"
import { cn } from "@/shared/lib/utils"

interface SectionHeadingProps {
	eyebrow: string
	title: string
	description?: string
	accent?: "amber" | "emerald"
	className?: string
}

const HEADING_ITEM_VARIANTS = {
	hidden: { opacity: 0, y: 12 },
	visible: (delay: number) => {
		return {
			opacity: 1,
			y: 0,
			transition: { duration: 0.38, delay, ease: forgeEase },
		}
	},
}

const SectionHeading = ({
	eyebrow,
	title,
	description,
	accent = "amber",
	className,
}: SectionHeadingProps) => {
	const reveal = useBelowFoldReveal<HTMLDivElement>()

	const labelClass = accent === "emerald" ? "text-emerald-glow" : "text-amber"

	return (
		<m.div
			ref={reveal.ref}
			initial={false}
			animate={reveal.animate}
			className={cn("space-y-3", className)}
		>
			<m.p
				custom={0}
				variants={HEADING_ITEM_VARIANTS}
				className={cn("font-pixel text-xs tracking-[0.14em] uppercase", labelClass)}
			>
				{eyebrow}
			</m.p>
			<m.h2
				custom={0.06}
				variants={HEADING_ITEM_VARIANTS}
				className="display-crisp text-4xl leading-[0.98] text-balance text-cream sm:text-5xl lg:text-6xl"
			>
				{title}
			</m.h2>
			{description && (
				<m.p
					custom={0.12}
					variants={HEADING_ITEM_VARIANTS}
					className="max-w-2xl text-base leading-relaxed text-sage sm:text-lg"
				>
					{description}
				</m.p>
			)}
		</m.div>
	)
}

export default SectionHeading
