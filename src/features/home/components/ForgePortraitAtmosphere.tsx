import { useReducedMotion } from "motion/react"
import AtmosphereWarpRegion from "@/shared/components/AtmosphereWarpRegion"

const PORTRAIT_WIDTH = 864
const PORTRAIT_HEIGHT = 1152

const SERVER_LEDS = [
	{
		left: "51.8%",
		top: "51.2%",
		color: "bg-emerald-glow shadow-[0_0_6px_rgba(52,211,153,0.9)]",
		delay: "0s",
		duration: "2.1s",
	},
	{
		left: "51.8%",
		top: "53.0%",
		color: "bg-amber shadow-[0_0_6px_rgba(255,197,102,0.9)]",
		delay: "0.7s",
		duration: "3.3s",
	},
	{
		left: "50.2%",
		top: "54.0%",
		color: "bg-emerald-glow shadow-[0_0_6px_rgba(52,211,153,0.9)]",
		delay: "1.4s",
		duration: "1.9s",
	},
	{
		left: "52.4%",
		top: "54.5%",
		color: "bg-emerald-glow shadow-[0_0_6px_rgba(52,211,153,0.9)]",
		delay: "0.3s",
		duration: "2.7s",
	},
	{
		left: "50.5%",
		top: "55.0%",
		color: "bg-amber shadow-[0_0_6px_rgba(255,197,102,0.9)]",
		delay: "1.8s",
		duration: "2.9s",
	},
] as const

const CHIMNEY_EMBERS = [
	{ left: "33.1%", top: "38.8%", delay: "0s", duration: "5.2s", size: "size-1" },
	{ left: "33.9%", top: "38.4%", delay: "1.1s", duration: "6.0s", size: "size-0.5" },
	{ left: "33.4%", top: "39.1%", delay: "2.3s", duration: "4.8s", size: "size-1" },
	{ left: "33.7%", top: "38.6%", delay: "3.4s", duration: "5.6s", size: "size-0.5" },
	{ left: "48.8%", top: "60.8%", delay: "0.8s", duration: "3.6s", size: "size-1" },
	{ left: "49.4%", top: "60.4%", delay: "2.0s", duration: "4.1s", size: "size-0.5" },
] as const

const FIREFLIES = [
	{ left: "14%", top: "24%", delay: "0.3s", duration: "7.4s", emerald: false },
	{ left: "26%", top: "19%", delay: "1.8s", duration: "8.2s", emerald: true },
	{ left: "66%", top: "22%", delay: "0.9s", duration: "7.8s", emerald: true },
	{ left: "82%", top: "28%", delay: "2.7s", duration: "8.6s", emerald: false },
] as const

const ForgePortraitAtmosphere = () => {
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
				src="/art/hero-forge-portrait-864.webp"
				imageWidth={PORTRAIT_WIDTH}
				imageHeight={PORTRAIT_HEIGHT}
				regionX={260}
				regionY={432}
				regionWidth={62}
				regionHeight={44}
				maskCenterX={291}
				maskCenterY={454}
				maskRadiusX={26}
				maskRadiusY={18}
				baseFrequency="0.08 0.16"
				baseFrequencyValues="0.08 0.16;0.1 0.22;0.07 0.14;0.08 0.16"
				duration="3.6s"
				scale={3.4}
				seed={19}
			/>
			<AtmosphereWarpRegion
				src="/art/hero-forge-portrait-864.webp"
				imageWidth={PORTRAIT_WIDTH}
				imageHeight={PORTRAIT_HEIGHT}
				regionX={288}
				regionY={604}
				regionWidth={68}
				regionHeight={78}
				maskCenterX={322}
				maskCenterY={643}
				maskRadiusX={28}
				maskRadiusY={32}
				baseFrequency="0.06 0.14"
				baseFrequencyValues="0.06 0.14;0.085 0.21;0.05 0.12;0.06 0.14"
				duration="3.2s"
				scale={4.2}
				seed={7}
			/>
			<AtmosphereWarpRegion
				src="/art/hero-forge-portrait-864.webp"
				imageWidth={PORTRAIT_WIDTH}
				imageHeight={PORTRAIT_HEIGHT}
				regionX={302}
				regionY={682}
				regionWidth={72}
				regionHeight={48}
				maskCenterX={338}
				maskCenterY={706}
				maskRadiusX={30}
				maskRadiusY={20}
				baseFrequency="0.07 0.15"
				baseFrequencyValues="0.07 0.15;0.09 0.22;0.06 0.13;0.07 0.15"
				duration="2.8s"
				scale={3.6}
				seed={13}
			/>
			<AtmosphereWarpRegion
				src="/art/hero-forge-portrait-864.webp"
				imageWidth={PORTRAIT_WIDTH}
				imageHeight={PORTRAIT_HEIGHT}
				regionX={396}
				regionY={688}
				regionWidth={66}
				regionHeight={42}
				maskCenterX={429}
				maskCenterY={709}
				maskRadiusX={28}
				maskRadiusY={18}
				baseFrequency="0.09 0.18"
				baseFrequencyValues="0.09 0.18;0.11 0.24;0.08 0.15;0.09 0.18"
				duration="4.1s"
				scale={2.4}
				seed={23}
			/>

			<div className="absolute top-[56.2%] left-[37.6%] aspect-square w-[26%] animate-forge-flicker rounded-full bg-[radial-gradient(circle_closest-side,rgba(255,148,36,0.34)_0%,rgba(237,102,24,0.12)_48%,transparent_100%)] mix-blend-screen will-change-[transform,opacity]" />
			<div className="absolute top-[61.5%] left-[39.2%] aspect-square w-[10%] animate-forge-flicker rounded-full bg-[radial-gradient(circle_closest-side,rgba(255,188,82,0.3)_0%,rgba(237,92,16,0.1)_52%,transparent_100%)] mix-blend-screen will-change-[transform,opacity] [animation-delay:1.1s] [animation-duration:2.1s]" />
			<div className="absolute top-[39.2%] left-[33.4%] aspect-square w-[7%] animate-forge-flicker rounded-full bg-[radial-gradient(circle_closest-side,rgba(255,196,94,0.36)_0%,rgba(255,140,29,0.1)_54%,transparent_100%)] mix-blend-screen will-change-[transform,opacity] [animation-delay:0.8s] [animation-duration:1.9s]" />
			<div className="absolute top-[61.8%] left-[49%] aspect-square w-[14%] animate-ingot-pulse rounded-full bg-[radial-gradient(circle_closest-side,rgba(255,206,118,0.34)_0%,rgba(255,140,29,0.12)_48%,transparent_100%)] mix-blend-screen will-change-[transform,opacity]" />
			<div className="absolute top-[55.6%] left-[17.8%] aspect-square w-[10%] animate-lantern-breathe rounded-full bg-[radial-gradient(circle_closest-side,rgba(255,197,102,0.3)_0%,rgba(255,170,70,0.08)_54%,transparent_100%)] mix-blend-screen will-change-[transform,opacity]" />
			<div className="absolute top-[52%] left-[72.5%] aspect-square w-[10%] animate-lantern-breathe rounded-full bg-[radial-gradient(circle_closest-side,rgba(255,197,102,0.28)_0%,rgba(255,170,70,0.08)_54%,transparent_100%)] mix-blend-screen will-change-[transform,opacity] [animation-delay:1.5s]" />
			<div className="absolute top-[44%] left-[44.2%] aspect-square w-[8.5%] animate-beacon-pulse rounded-full bg-[radial-gradient(circle_closest-side,rgba(52,211,153,0.32)_0%,rgba(52,211,153,0.08)_54%,transparent_100%)] mix-blend-screen will-change-[transform,opacity]" />
			<div className="absolute top-[48.2%] left-[67.6%] aspect-square w-[8.5%] animate-beacon-pulse rounded-full bg-[radial-gradient(circle_closest-side,rgba(52,211,153,0.3)_0%,rgba(52,211,153,0.08)_54%,transparent_100%)] mix-blend-screen will-change-[transform,opacity] [animation-delay:2.1s]" />

			{SERVER_LEDS.map((led) => {
				return (
					<span
						key={led.left + "-" + led.top}
						style={{
							left: led.left,
							top: led.top,
							animationDelay: led.delay,
							animationDuration: led.duration,
						}}
						className={
							"will-change-opacity absolute size-1 -translate-x-1/2 -translate-y-1/2 animate-led-blink rounded-full " +
							led.color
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

			{FIREFLIES.map((fly) => {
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

export default ForgePortraitAtmosphere
