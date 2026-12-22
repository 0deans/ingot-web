import { useReducedMotion } from "motion/react"
import AtmosphereWarpRegion from "@/shared/components/AtmosphereWarpRegion"

const PORTRAIT_WIDTH = 864
const PORTRAIT_HEIGHT = 1152

const STARS = [
	{ left: "10%", top: "10%", delay: "0.2s", duration: "4.4s", big: true },
	{ left: "24%", top: "18%", delay: "2.1s", duration: "3.9s", big: false },
	{ left: "42%", top: "8%", delay: "1.3s", duration: "5.0s", big: true },
	{ left: "58%", top: "15%", delay: "0.7s", duration: "4.2s", big: false },
	{ left: "74%", top: "11%", delay: "2.8s", duration: "4.8s", big: true },
	{ left: "88%", top: "20%", delay: "1.6s", duration: "3.7s", big: false },
] as const

const CHIMNEY_EMBERS = [
	{ left: "19.8%", top: "60.8%", delay: "0s", duration: "5.2s", size: "size-1" },
	{ left: "20.4%", top: "60.4%", delay: "1.3s", duration: "6.0s", size: "size-0.5" },
	{ left: "20.0%", top: "61.1%", delay: "2.5s", duration: "4.9s", size: "size-1" },
	{ left: "20.6%", top: "60.7%", delay: "3.6s", duration: "5.7s", size: "size-0.5" },
] as const

const BANK_FIREFLIES = [
	{ left: "12%", top: "88%", delay: "0.4s", duration: "7.6s", emerald: false },
	{ left: "68%", top: "82%", delay: "1.4s", duration: "7.3s", emerald: true },
	{ left: "84%", top: "76%", delay: "3.2s", duration: "8.8s", emerald: true },
] as const

const ValleyPortraitAtmosphere = () => {
	const reduced = useReducedMotion()

	if (reduced) {
		return null
	}

	return (
		<div
			aria-hidden="true"
			className="pointer-events-none absolute inset-0 isolate overflow-hidden contain-strict"
		>
			<AtmosphereWarpRegion
				src="/art/footer-valley-portrait-864.webp"
				imageWidth={PORTRAIT_WIDTH}
				imageHeight={PORTRAIT_HEIGHT}
				regionX={180}
				regionY={990}
				regionWidth={490}
				regionHeight={160}
				maskCenterX={425}
				maskCenterY={1070}
				maskRadiusX={230}
				maskRadiusY={74}
				baseFrequency="0.015 0.085"
				baseFrequencyValues="0.015 0.085;0.019 0.115;0.013 0.07;0.015 0.085"
				duration="6.2s"
				scale={4.2}
				seed={3}
			/>
			<AtmosphereWarpRegion
				src="/art/footer-valley-portrait-864.webp"
				imageWidth={PORTRAIT_WIDTH}
				imageHeight={PORTRAIT_HEIGHT}
				regionX={96}
				regionY={862}
				regionWidth={74}
				regionHeight={64}
				maskCenterX={133}
				maskCenterY={894}
				maskRadiusX={30}
				maskRadiusY={26}
				baseFrequency="0.07 0.16"
				baseFrequencyValues="0.07 0.16;0.095 0.22;0.06 0.14;0.07 0.16"
				duration="3.3s"
				scale={3.6}
				seed={11}
			/>

			<div className="absolute top-[78.2%] left-[15.2%] aspect-square w-[16%] animate-forge-flicker rounded-full bg-[radial-gradient(circle_closest-side,rgba(255,148,36,0.34)_0%,rgba(237,102,24,0.12)_48%,transparent_100%)] mix-blend-screen will-change-[transform,opacity]" />
			<div className="absolute top-[76.6%] left-[27.8%] aspect-square w-[10%] animate-lantern-breathe rounded-full bg-[radial-gradient(circle_closest-side,rgba(255,197,102,0.28)_0%,rgba(255,170,70,0.08)_54%,transparent_100%)] mix-blend-screen will-change-[transform,opacity]" />
			<div className="absolute top-[76.4%] left-[40%] aspect-square w-[9%] animate-lantern-breathe rounded-full bg-[radial-gradient(circle_closest-side,rgba(255,197,102,0.26)_0%,rgba(255,170,70,0.07)_54%,transparent_100%)] mix-blend-screen will-change-[transform,opacity] [animation-delay:1.8s]" />
			<div className="absolute top-[63%] left-[79.4%] aspect-square w-[22%] animate-beacon-pulse rounded-full bg-[radial-gradient(circle_closest-side,rgba(52,211,153,0.38)_0%,rgba(52,211,153,0.16)_34%,rgba(52,211,153,0.04)_66%,transparent_100%)] mix-blend-screen will-change-[transform,opacity]" />
			<div className="absolute top-[63%] left-[79.4%] aspect-square w-[7%] animate-beacon-pulse rounded-full bg-[radial-gradient(circle_closest-side,rgba(167,243,208,0.34)_0%,rgba(52,211,153,0.14)_52%,transparent_100%)] mix-blend-screen will-change-[transform,opacity] [animation-duration:3.4s]" />
			<div className="absolute top-[91.5%] left-[51%] h-[14%] w-[44%] animate-beacon-pulse rounded-full bg-[radial-gradient(ellipse_closest-side,rgba(110,231,183,0.16)_0%,rgba(255,197,102,0.07)_52%,transparent_100%)] mix-blend-screen will-change-[transform,opacity] [animation-delay:1.2s] [animation-duration:4.6s]" />

			{STARS.map((star) => {
				return (
					<span
						key={star.left + "-" + star.top}
						style={{
							left: star.left,
							top: star.top,
							animationDelay: star.delay,
							animationDuration: star.duration,
						}}
						className={
							"absolute animate-star-twinkle rounded-full bg-cream shadow-[0_0_5px_rgba(243,230,199,0.75)] will-change-[transform,opacity] " +
							(star.big ? "size-1" : "size-0.5")
						}
					/>
				)
			})}

			{CHIMNEY_EMBERS.map((ember) => {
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

			{BANK_FIREFLIES.map((fly) => {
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
	)
}

export default ValleyPortraitAtmosphere
