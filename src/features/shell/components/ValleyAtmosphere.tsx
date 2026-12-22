import { useReducedMotion } from "motion/react"
import AtmosphereWarpRegion from "@/shared/components/AtmosphereWarpRegion"

const VALLEY_WIDTH = 1344
const VALLEY_HEIGHT = 756

const STARS = [
	{ left: "8%", top: "14%", delay: "0.2s", duration: "4.4s", big: true },
	{ left: "16%", top: "22%", delay: "2.4s", duration: "3.9s", big: false },
	{ left: "23%", top: "9%", delay: "1.3s", duration: "5.1s", big: true },
	{ left: "34%", top: "17%", delay: "0.7s", duration: "4.2s", big: false },
	{ left: "44%", top: "7%", delay: "3.1s", duration: "4.8s", big: true },
	{ left: "55%", top: "12%", delay: "1.8s", duration: "3.6s", big: false },
	{ left: "66%", top: "8%", delay: "0.4s", duration: "5.4s", big: true },
	{ left: "74%", top: "19%", delay: "2.9s", duration: "4.0s", big: false },
	{ left: "83%", top: "11%", delay: "1.1s", duration: "4.7s", big: true },
	{ left: "92%", top: "16%", delay: "3.6s", duration: "3.8s", big: false },
] as const

const CHIMNEY_EMBERS = [
	{ left: "24.2%", top: "45.1%", delay: "0s", duration: "5.2s", size: "size-1" },
	{ left: "24.9%", top: "44.8%", delay: "1.1s", duration: "6.0s", size: "size-0.5" },
	{ left: "24.5%", top: "45.3%", delay: "2.3s", duration: "4.9s", size: "size-1" },
	{ left: "25.3%", top: "44.9%", delay: "3.4s", duration: "5.7s", size: "size-0.5" },
	{ left: "24.0%", top: "45.2%", delay: "4.1s", duration: "6.3s", size: "size-0.5" },
	{ left: "24.8%", top: "45.0%", delay: "1.7s", duration: "5.5s", size: "size-1" },
] as const

const BANK_FIREFLIES = [
	{ left: "13%", top: "80%", delay: "0.4s", duration: "7.6s", emerald: false },
	{ left: "27%", top: "84%", delay: "2.5s", duration: "8.4s", emerald: false },
	{ left: "69%", top: "81%", delay: "1.2s", duration: "7.2s", emerald: true },
	{ left: "81%", top: "75%", delay: "3.7s", duration: "8.9s", emerald: true },
	{ left: "58%", top: "68%", delay: "2.0s", duration: "8.1s", emerald: true },
] as const

const ValleyAtmosphere = () => {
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
				src="/art/footer-valley-1344.webp"
				imageWidth={VALLEY_WIDTH}
				imageHeight={VALLEY_HEIGHT}
				regionX={370}
				regionY={594}
				regionWidth={560}
				regionHeight={162}
				maskCenterX={650}
				maskCenterY={676}
				maskRadiusX={270}
				maskRadiusY={82}
				baseFrequency="0.015 0.085"
				baseFrequencyValues="0.015 0.085;0.019 0.115;0.013 0.07;0.015 0.085"
				duration="6.2s"
				scale={4.5}
				seed={3}
			/>
			<AtmosphereWarpRegion
				src="/art/footer-valley-1344.webp"
				imageWidth={VALLEY_WIDTH}
				imageHeight={VALLEY_HEIGHT}
				regionX={226}
				regionY={520}
				regionWidth={116}
				regionHeight={92}
				maskCenterX={284}
				maskCenterY={566}
				maskRadiusX={52}
				maskRadiusY={40}
				baseFrequency="0.07 0.16"
				baseFrequencyValues="0.07 0.16;0.095 0.22;0.06 0.14;0.07 0.16"
				duration="3.3s"
				scale={4}
				seed={11}
			/>

			{/* True square containers with closest-side falloff prevent straight-edge clipping on non-square canvases. */}
			<div className="absolute top-[74.9%] left-[21.1%] aspect-square w-[11%] animate-forge-flicker rounded-full bg-[radial-gradient(circle_closest-side,rgba(255,148,36,0.34)_0%,rgba(237,102,24,0.12)_48%,transparent_100%)] mix-blend-screen will-change-[transform,opacity]" />
			<div className="absolute top-[74.6%] left-[21.1%] aspect-square w-[4.5%] animate-forge-flicker rounded-full bg-[radial-gradient(circle_closest-side,rgba(255,222,132,0.42)_0%,rgba(255,148,36,0.14)_52%,transparent_100%)] mix-blend-screen will-change-[transform,opacity] [animation-delay:0.5s] [animation-duration:1.8s]" />
			<div className="absolute top-[71.4%] left-[29.5%] aspect-square w-[7%] animate-lantern-breathe rounded-full bg-[radial-gradient(circle_closest-side,rgba(255,197,102,0.28)_0%,rgba(255,170,70,0.08)_54%,transparent_100%)] mix-blend-screen will-change-[transform,opacity]" />
			<div className="absolute top-[71%] left-[38%] aspect-square w-[6.5%] animate-lantern-breathe rounded-full bg-[radial-gradient(circle_closest-side,rgba(255,197,102,0.26)_0%,rgba(255,170,70,0.07)_54%,transparent_100%)] mix-blend-screen will-change-[transform,opacity] [animation-delay:1.8s]" />
			<div className="absolute top-[50.8%] left-[76.4%] aspect-square w-[16%] animate-beacon-pulse rounded-full bg-[radial-gradient(circle_closest-side,rgba(52,211,153,0.38)_0%,rgba(52,211,153,0.16)_34%,rgba(52,211,153,0.04)_66%,transparent_100%)] mix-blend-screen will-change-[transform,opacity]" />
			<div className="absolute top-[50.8%] left-[76.4%] aspect-square w-[5%] animate-beacon-pulse rounded-full bg-[radial-gradient(circle_closest-side,rgba(167,243,208,0.34)_0%,rgba(52,211,153,0.14)_52%,transparent_100%)] mix-blend-screen will-change-[transform,opacity] [animation-duration:3.4s]" />
			<div className="absolute top-[88%] left-[48%] h-[16%] w-[34%] animate-beacon-pulse rounded-full bg-[radial-gradient(ellipse_closest-side,rgba(110,231,183,0.18)_0%,rgba(255,197,102,0.07)_52%,transparent_100%)] mix-blend-screen will-change-[transform,opacity] [animation-delay:1.2s] [animation-duration:4.6s]" />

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

export default ValleyAtmosphere
