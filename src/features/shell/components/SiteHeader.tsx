import { ArrowUpRight } from "lucide-react"
import { m } from "motion/react"
import { brandTilt, MotionLink } from "@/features/shell/components/SiteMotion"
import { cn } from "@/shared/lib/utils"
import { buttonVariants } from "@/shared/ui/button"

const SiteHeader = () => {
	return (
		<header className="absolute inset-x-0 top-0 z-20 mx-auto flex w-full max-w-440 items-center justify-between gap-4 px-5 py-4 sm:px-8 sm:py-6 lg:relative lg:px-14 xl:px-20">
			<MotionLink
				to="/"
				whileHover="hover"
				className="inline-flex min-h-9 items-center gap-2.5 text-cream no-underline sm:min-h-0"
			>
				<m.img
					variants={brandTilt}
					src="/ingot.svg"
					alt=""
					width={34}
					height={34}
					className="pixel-art size-8 shrink-0 sm:size-9"
				/>
				<span className="display-crisp text-3xl leading-none tracking-wide text-cream sm:text-[34px]">
					Ingot
				</span>
			</MotionLink>

			<nav aria-label="Main" className="flex items-center gap-2 sm:gap-5">
				<a
					href="#preview"
					className="hidden font-pixel text-xs text-cream-soft transition-colors hover:text-amber sm:inline-block"
				>
					Preview
				</a>
				<a
					href="#engines"
					className="hidden font-pixel text-xs text-cream-soft transition-colors hover:text-amber md:inline-block"
				>
					Engines
				</a>
				<a
					href="https://github.com/0deans/ingot"
					target="_blank"
					rel="noreferrer"
					className={cn(buttonVariants({ variant: "frame", size: "sm" }), "h-9 gap-1.5 sm:h-8")}
				>
					<span>GitHub</span>
					<ArrowUpRight className="size-3.5 text-amber" aria-hidden="true" />
				</a>
			</nav>
		</header>
	)
}

export default SiteHeader
