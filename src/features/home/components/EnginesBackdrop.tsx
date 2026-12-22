import { useReducedMotion } from "motion/react"
import AtmosphereWarpRegion from "@/shared/components/AtmosphereWarpRegion"
import { BLANK_PIXEL } from "@/shared/lib/blankPixel"

const FOUNDRY_WIDTH = 1344
const FOUNDRY_HEIGHT = 756

const GRATE_EMBERS = [
	{ left: "11.5%", top: "58.2%", delay: "0s", duration: "4.6s", size: "size-1" },
	{ left: "12.2%", top: "57.6%", delay: "1.4s", duration: "5.4s", size: "size-0.5" },
	{ left: "11.8%", top: "58.8%", delay: "2.8s", duration: "4.9s", size: "size-0.5" },
	{ left: "12.5%", top: "58.1%", delay: "3.7s", duration: "5.8s", size: "size-1" },
] as const

const FOUNDRY_FIREFLIES = [
	{ left: "7%", top: "34%", delay: "0.6s", duration: "8.1s", emerald: false },
	{ left: "15%", top: "74%", delay: "2.3s", duration: "8.7s", emerald: false },
	{ left: "81%", top: "31%", delay: "1.1s", duration: "7.8s", emerald: true },
	{ left: "90%", top: "68%", delay: "3.4s", duration: "8.4s", emerald: true },
	{ left: "85%", top: "78%", delay: "1.9s", duration: "9.0s", emerald: true },
] as const

const EnginesBackdrop = () => {
	const reduced = useReducedMotion()

	return (
		<div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
			<div className="sticky top-0 flex h-dvh w-full items-center justify-center overflow-hidden bg-forest-void">
				<div className="relative aspect-864/1152 min-h-full min-w-full shrink-0 lg:hidden">
					<picture className="block size-full">
						<source
							media="(max-width: 1023px)"
							srcSet="/art/engines-foundry-portrait-640.webp 640w, /art/engines-foundry-portrait-864.webp 864w"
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
							<AtmosphereWarpRegion
								src="/art/engines-foundry-portrait-864.webp"
								imageWidth={864}
								imageHeight={1152}
								regionX={86}
								regionY={694}
								regionWidth={62}
								regionHeight={102}
								maskCenterX={117}
								maskCenterY={745}
								maskRadiusX={26}
								maskRadiusY={44}
								baseFrequency="0.07 0.16"
								baseFrequencyValues="0.07 0.16;0.095 0.22;0.06 0.14;0.07 0.16"
								duration="3.1s"
								scale={3.4}
								seed={17}
							/>

							<div className="absolute top-[64.8%] left-[13.4%] aspect-square w-[18%] animate-forge-flicker rounded-full bg-[radial-gradient(circle_closest-side,rgba(255,148,36,0.34)_0%,rgba(237,102,24,0.12)_48%,transparent_100%)] mix-blend-screen will-change-[transform,opacity]" />
							<div className="absolute top-[56.8%] left-[82.8%] aspect-square w-[13%] animate-beacon-pulse rounded-full bg-[radial-gradient(circle_closest-side,rgba(52,211,153,0.34)_0%,rgba(52,211,153,0.12)_44%,transparent_100%)] mix-blend-screen will-change-[transform,opacity]" />
							<div className="absolute top-[64.2%] left-[86.8%] aspect-square w-[14%] animate-beacon-pulse rounded-full bg-[radial-gradient(circle_closest-side,rgba(52,211,153,0.32)_0%,rgba(52,211,153,0.1)_46%,transparent_100%)] mix-blend-screen will-change-[transform,opacity] [animation-delay:1.6s] [animation-duration:4.4s]" />
						</div>
					)}
				</div>

				<div className="relative hidden aspect-1344/756 min-h-full min-w-full shrink-0 lg:block">
					<picture className="block size-full">
						<source
							media="(min-width: 1024px)"
							srcSet="/art/engines-foundry-640.webp 640w, /art/engines-foundry-960.webp 960w, /art/engines-foundry-1344.webp 1344w"
							sizes="100vw"
						/>
						<img
							src={BLANK_PIXEL}
							alt=""
							width={FOUNDRY_WIDTH}
							height={FOUNDRY_HEIGHT}
							loading="lazy"
							decoding="async"
							className="block size-full opacity-90"
						/>
					</picture>

					{!reduced && (
						<div className="absolute inset-0 isolate overflow-hidden contain-strict">
							<AtmosphereWarpRegion
								src="/art/engines-foundry-1344.webp"
								imageWidth={FOUNDRY_WIDTH}
								imageHeight={FOUNDRY_HEIGHT}
								regionX={132}
								regionY={402}
								regionWidth={62}
								regionHeight={74}
								maskCenterX={163}
								maskCenterY={439}
								maskRadiusX={26}
								maskRadiusY={32}
								baseFrequency="0.07 0.16"
								baseFrequencyValues="0.07 0.16;0.095 0.22;0.06 0.14;0.07 0.16"
								duration="3.1s"
								scale={3.6}
								seed={17}
							/>

							{/* True square containers with closest-side falloff prevent edge clipping on 16:9 canvases. */}
							<div className="absolute top-[58.72%] left-[11.88%] aspect-square w-[14%] animate-forge-flicker rounded-full bg-[radial-gradient(circle_closest-side,rgba(255,148,36,0.34)_0%,rgba(237,102,24,0.12)_48%,transparent_100%)] mix-blend-screen will-change-[transform,opacity]" />
							<div className="absolute top-[58.72%] left-[11.88%] aspect-square w-[5.5%] animate-forge-flicker rounded-full bg-[radial-gradient(circle_closest-side,rgba(255,222,132,0.38)_0%,rgba(255,148,36,0.14)_52%,transparent_100%)] mix-blend-screen will-change-[transform,opacity] [animation-delay:0.4s] [animation-duration:1.8s]" />
							<div className="absolute top-[48.06%] left-[83.67%] aspect-square w-[9%] animate-beacon-pulse rounded-full bg-[radial-gradient(circle_closest-side,rgba(52,211,153,0.34)_0%,rgba(52,211,153,0.12)_44%,transparent_100%)] mix-blend-screen will-change-[transform,opacity]" />
							<div className="absolute top-[56.33%] left-[87.22%] aspect-square w-[11%] animate-beacon-pulse rounded-full bg-[radial-gradient(circle_closest-side,rgba(52,211,153,0.32)_0%,rgba(52,211,153,0.1)_46%,transparent_100%)] mix-blend-screen will-change-[transform,opacity] [animation-delay:1.6s] [animation-duration:4.4s]" />

							{GRATE_EMBERS.map((ember) => {
								return (
									<span
										key={ember.left + "-" + ember.delay}
										style={{
											left: ember.left,
											top: ember.top,
											animationDelay: ember.delay,
											animationDuration: ember.duration,
										}}
										className={
											"absolute animate-ember-rise rounded-full bg-amber shadow-[0_0_6px_rgba(255,156,46,0.9)] will-change-[transform,opacity] " +
											ember.size
										}
									/>
								)
							})}

							{FOUNDRY_FIREFLIES.map((fly) => {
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

				<div className="absolute inset-0 bg-[radial-gradient(ellipse_62%_64%_at_50%_50%,rgba(9,14,11,0.52)_0%,transparent_100%)]" />
			</div>

			<div className="absolute inset-x-0 top-0 h-44 bg-[linear-gradient(to_bottom,#101813_0%,rgba(16,24,19,0.5)_50%,transparent_100%)]" />
			<div className="absolute inset-x-0 bottom-0 h-44 bg-[linear-gradient(to_top,#101813_0%,rgba(16,24,19,0.5)_50%,transparent_100%)]" />
		</div>
	)
}

export default EnginesBackdrop
