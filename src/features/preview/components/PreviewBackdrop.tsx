import { useReducedMotion } from "motion/react"
import { BLANK_PIXEL } from "@/shared/lib/blankPixel"

const FLANK_FIREFLIES = [
	{ left: "6%", top: "42%", delay: "0.4s", duration: "7.4s", emerald: false },
	{ left: "11%", top: "30%", delay: "2.1s", duration: "8.2s", emerald: false },
	{ left: "17%", top: "54%", delay: "3.3s", duration: "7.8s", emerald: false },
	{ left: "8%", top: "76%", delay: "1.4s", duration: "8.6s", emerald: false },
	{ left: "81%", top: "40%", delay: "0.9s", duration: "7.9s", emerald: true },
	{ left: "89%", top: "32%", delay: "2.8s", duration: "8.8s", emerald: true },
	{ left: "93%", top: "52%", delay: "1.7s", duration: "7.2s", emerald: true },
	{ left: "84%", top: "78%", delay: "3.9s", duration: "8.4s", emerald: true },
] as const

const PORTRAIT_FIREFLIES = [
	{ left: "12%", top: "32%", delay: "0.4s", duration: "7.6s", emerald: false },
	{ left: "22%", top: "54%", delay: "2.1s", duration: "8.4s", emerald: false },
	{ left: "78%", top: "36%", delay: "1.1s", duration: "7.8s", emerald: true },
	{ left: "88%", top: "58%", delay: "2.9s", duration: "8.6s", emerald: true },
] as const

const PreviewBackdrop = () => {
	const reduced = useReducedMotion()

	return (
		<div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
			<div className="sticky top-0 flex h-dvh w-full items-center justify-center overflow-hidden bg-[#0c1410]">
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
							loading="lazy"
							decoding="async"
							className="block size-full opacity-90"
						/>
					</picture>

					{!reduced && (
						<div className="absolute inset-0 isolate overflow-hidden contain-strict">
							<div className="absolute top-[74.6%] left-[28.2%] aspect-square w-[16%] animate-lantern-breathe rounded-full bg-[radial-gradient(circle_closest-side,rgba(255,197,102,0.34)_0%,rgba(255,148,36,0.12)_48%,transparent_100%)] mix-blend-screen will-change-[transform,opacity]" />
							<div className="absolute top-[76.6%] left-[82.6%] aspect-square w-[18%] animate-beacon-pulse rounded-full bg-[radial-gradient(circle_closest-side,rgba(52,211,153,0.36)_0%,rgba(52,211,153,0.14)_38%,rgba(52,211,153,0.03)_68%,transparent_100%)] mix-blend-screen will-change-[transform,opacity]" />
							<div className="absolute inset-x-[-6%] bottom-[14%] h-[20%] animate-mist-drift bg-[radial-gradient(ellipse_closest-side,rgba(124,163,98,0.12)_0%,transparent_100%)] will-change-[transform,opacity]" />

							{PORTRAIT_FIREFLIES.map((fly) => {
								return (
									<span
										key={fly.left + "-" + fly.top}
										style={{
											left: fly.left,
											top: fly.top,
											animationDelay: fly.delay,
											animationDuration: fly.duration,
										}}
										className={
											"absolute size-1 animate-firefly-drift rounded-full will-change-[transform,opacity] " +
											(fly.emerald
												? "bg-emerald-glow shadow-[0_0_8px_rgba(52,211,153,0.85)]"
												: "bg-amber shadow-[0_0_8px_rgba(255,197,102,0.85)]")
										}
									/>
								)
							})}
						</div>
					)}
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
							loading="lazy"
							decoding="async"
							className="block size-full opacity-90"
						/>
					</picture>

					{!reduced && (
						<div className="absolute inset-0 isolate overflow-hidden contain-strict">
							{/* True square containers with closest-side falloff prevent edge clipping on 16:9 canvases. */}
							<div className="absolute top-[62.4%] left-[20.35%] aspect-square w-[11%] animate-lantern-breathe rounded-full bg-[radial-gradient(circle_closest-side,rgba(255,197,102,0.34)_0%,rgba(255,148,36,0.12)_48%,transparent_100%)] mix-blend-screen will-change-[transform,opacity]" />
							<div className="absolute top-[62.4%] left-[20.35%] aspect-square w-[4%] animate-lantern-breathe rounded-full bg-[radial-gradient(circle_closest-side,rgba(255,232,166,0.36)_0%,rgba(255,176,72,0.12)_52%,transparent_100%)] mix-blend-screen will-change-[transform,opacity] [animation-duration:3.4s]" />
							<div className="absolute top-[65.54%] left-[87.62%] aspect-square w-[13%] animate-beacon-pulse rounded-full bg-[radial-gradient(circle_closest-side,rgba(52,211,153,0.36)_0%,rgba(52,211,153,0.14)_38%,rgba(52,211,153,0.03)_68%,transparent_100%)] mix-blend-screen will-change-[transform,opacity]" />
							<div className="absolute top-[65.54%] left-[87.62%] aspect-square w-[4.8%] animate-beacon-pulse rounded-full bg-[radial-gradient(circle_closest-side,rgba(167,243,208,0.32)_0%,rgba(52,211,153,0.12)_52%,transparent_100%)] mix-blend-screen will-change-[transform,opacity] [animation-duration:3.6s]" />

							<div className="absolute inset-x-[-6%] bottom-[12%] h-[24%] animate-mist-drift bg-[radial-gradient(ellipse_closest-side,rgba(124,163,98,0.12)_0%,transparent_100%)] will-change-[transform,opacity]" />

							{FLANK_FIREFLIES.map((fly) => {
								return (
									<span
										key={fly.left + "-" + fly.top}
										style={{
											left: fly.left,
											top: fly.top,
											animationDelay: fly.delay,
											animationDuration: fly.duration,
										}}
										className={
											"absolute size-1 animate-firefly-drift rounded-full will-change-[transform,opacity] " +
											(fly.emerald
												? "bg-emerald-glow shadow-[0_0_8px_rgba(52,211,153,0.85)]"
												: "bg-amber shadow-[0_0_8px_rgba(255,197,102,0.85)]")
										}
									/>
								)
							})}
						</div>
					)}
				</div>

				<div className="absolute inset-0 bg-[radial-gradient(ellipse_56%_62%_at_50%_50%,rgba(10,16,12,0.48)_0%,transparent_100%)]" />
			</div>

			<div className="absolute inset-x-0 top-0 h-44 bg-[linear-gradient(to_bottom,#101813_0%,rgba(16,24,19,0.5)_50%,transparent_100%)]" />
			<div className="absolute inset-x-0 bottom-0 h-44 bg-[linear-gradient(to_top,#101813_0%,rgba(16,24,19,0.5)_50%,transparent_100%)]" />
		</div>
	)
}

export default PreviewBackdrop
