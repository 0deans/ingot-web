import { Link, useLocation } from "@tanstack/react-router"
import { ArrowLeft, ArrowUpRight, Compass, Cpu, Monitor } from "lucide-react"
import { m, useReducedMotion } from "motion/react"
import { BLANK_PIXEL } from "@/shared/lib/blankPixel"
import { GITHUB_REPO_URL } from "@/shared/lib/siteMeta"
import { cn } from "@/shared/lib/utils"
import { buttonVariants } from "@/shared/ui/button"

const FORGE_EASE = [0.22, 1, 0.36, 1] as const

const CONTAINER_VARIANTS = {
	hidden: { opacity: 0 },
	visible: {
		opacity: 1,
		transition: {
			duration: 0.25,
			ease: FORGE_EASE,
			staggerChildren: 0.055,
		},
	},
}

const ITEM_VARIANTS = {
	hidden: { opacity: 0, y: 14, scale: 0.98 },
	visible: {
		opacity: 1,
		y: 0,
		scale: 1,
		transition: { duration: 0.38, ease: FORGE_EASE },
	},
}

const NotFoundView = () => {
	const location = useLocation()
	const reduced = useReducedMotion()

	const missingPath = location.pathname || "/"

	return (
		<>
			<title>Page not found – Ingot</title>
			<meta name="robots" content="noindex, nofollow" />

			<section className="relative isolate flex min-h-dvh flex-col overflow-hidden bg-forest-ink">
				<div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
					<div className="flex size-full items-center justify-center overflow-hidden bg-[#0c1410]">
						<div className="relative aspect-864/1152 min-h-full min-w-full shrink-0 lg:hidden">
							<picture className="block size-full">
								<source
									media="(max-width: 1023px)"
									srcSet="/art/preview-canopy-portrait-640.webp 640w, /art/preview-canopy-portrait-864.webp 864w"
									sizes="100vw"
								/>
								<img
									src={BLANK_PIXEL}
									alt=""
									width={864}
									height={1152}
									decoding="async"
									className="block size-full opacity-75"
								/>
							</picture>
						</div>

						<div className="relative hidden aspect-1344/756 min-h-full min-w-full shrink-0 lg:block">
							<picture className="block size-full">
								<source
									media="(min-width: 1024px)"
									srcSet="/art/preview-canopy-640.webp 640w, /art/preview-canopy-960.webp 960w, /art/preview-canopy-1344.webp 1344w"
									sizes="100vw"
								/>
								<img
									src={BLANK_PIXEL}
									alt=""
									width={1344}
									height={756}
									decoding="async"
									className="block size-full opacity-75"
								/>
							</picture>
						</div>
					</div>

					<div className="absolute inset-0 bg-[radial-gradient(ellipse_52%_50%_at_50%_46%,rgba(16,24,19,0.52)_0%,rgba(11,17,13,0.72)_72%,rgba(11,17,13,0.88)_100%)]" />
					<div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(16,24,19,0.72)_0%,transparent_22%,transparent_66%,rgba(16,24,19,0.78)_88%,#101813_100%)]" />
					<div className="absolute top-[42%] left-1/2 aspect-square w-[min(92vw,540px)] -translate-1/2 rounded-full bg-[radial-gradient(circle_closest-side,rgba(255,140,29,0.14)_0%,rgba(52,211,153,0.06)_48%,transparent_100%)]" />
					<div className="dither-grid absolute inset-x-0 bottom-0 h-24 mask-[linear-gradient(to_top,black,transparent)] opacity-22" />
				</div>

				<header className="relative z-20 mx-auto flex w-full max-w-440 items-center justify-between gap-4 px-5 py-4 sm:px-8 sm:py-6 lg:px-14 xl:px-20">
					<Link
						to="/"
						className="inline-flex min-h-9 items-center gap-2.5 text-cream no-underline transition-opacity hover:opacity-90 sm:min-h-0"
					>
						<img
							src="/ingot.svg"
							alt=""
							width={34}
							height={34}
							className="pixel-art size-8 shrink-0 sm:size-9"
						/>
						<span className="display-crisp text-3xl leading-none tracking-wide text-cream sm:text-[34px]">
							Ingot
						</span>
					</Link>

					<a
						href={GITHUB_REPO_URL}
						target="_blank"
						rel="noreferrer"
						className={cn(buttonVariants({ variant: "frame", size: "sm" }), "h-9 gap-1.5 sm:h-8")}
					>
						<span>GitHub</span>
						<ArrowUpRight className="size-3.5 text-amber" aria-hidden="true" />
					</a>
				</header>

				<div className="relative z-10 mx-auto flex w-full max-w-3xl flex-1 items-center justify-center px-5 pt-6 pb-20 sm:px-8 sm:pb-24">
					<m.div
						variants={CONTAINER_VARIANTS}
						initial={reduced ? false : "hidden"}
						animate="visible"
						className="pixel-shadow relative flex w-full flex-col items-center overflow-hidden rounded-md border border-forest-edge-hi/85 bg-forest-panel/82 px-6 py-10 text-center backdrop-blur-xs sm:px-10 sm:py-12"
					>
						<div
							aria-hidden="true"
							className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(to_right,transparent,rgba(255,197,102,0.55),transparent)]"
						/>

						<m.div variants={ITEM_VARIANTS} className="relative flex flex-col items-center">
							<img
								src="/art/spot-map-256.webp"
								alt=""
								width={96}
								height={96}
								decoding="async"
								className="size-20 rounded-sm mask-[radial-gradient(closest-side,black_58%,transparent_100%)] object-cover mix-blend-lighten sm:size-24"
							/>
							<p
								aria-hidden="true"
								className="display-crisp -mt-3 text-[84px] leading-[0.82] tracking-wider text-amber [text-shadow:0_6px_28px_rgba(255,140,29,0.28)] sm:text-[112px]"
							>
								404
							</p>
						</m.div>

						<m.div
							variants={ITEM_VARIANTS}
							className="mt-4 inline-flex max-w-full items-center gap-2 rounded-xs border border-forest-edge-hi/80 bg-forest-void/90 px-3 py-1.5 font-mono text-xs text-sage"
						>
							<Compass className="size-3.5 shrink-0 text-emerald-glow" aria-hidden="true" />
							<span className="text-amber" aria-hidden="true">
								&gt;
							</span>
							<span className="truncate text-cream-soft" title={missingPath}>
								{missingPath}
							</span>
							<span className="shrink-0 text-forest-edge-hi" aria-hidden="true">
								·
							</span>
							<span className="shrink-0 font-pixel text-[10px] tracking-wider text-copper uppercase">
								Not found
							</span>
						</m.div>

						<m.h1
							variants={ITEM_VARIANTS}
							className="display-crisp mt-5 text-4xl leading-[0.95] text-balance text-cream [text-shadow:0_4px_20px_rgba(0,0,0,0.65)] sm:text-5xl lg:text-6xl"
						>
							You wandered off the map.
						</m.h1>

						<m.p
							variants={ITEM_VARIANTS}
							className="mt-3 max-w-md text-sm leading-relaxed text-cream-soft/90 sm:text-base"
						>
							Ingot&apos;s site lives on a single page. Head back to the forge for live previews,
							server cores, and downloads.
						</m.p>

						<m.div
							variants={ITEM_VARIANTS}
							className="mt-7 flex w-full flex-col items-stretch justify-center gap-2.5 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-3"
						>
							<Link to="/" className={cn(buttonVariants({ variant: "ingot", size: "lg" }), "px-6")}>
								<ArrowLeft className="size-4" aria-hidden="true" />
								<span>Back to Ingot</span>
							</Link>

							<Link
								to="/"
								hash="preview"
								className={cn(buttonVariants({ variant: "frame", size: "lg" }))}
							>
								<Monitor className="size-4 text-emerald-glow" aria-hidden="true" />
								<span>App preview</span>
							</Link>

							<Link
								to="/"
								hash="engines"
								className={cn(buttonVariants({ variant: "frame", size: "lg" }))}
							>
								<Cpu className="size-4 text-amber" aria-hidden="true" />
								<span>Engines &amp; cores</span>
							</Link>
						</m.div>
					</m.div>
				</div>
			</section>
		</>
	)
}

export default NotFoundView
