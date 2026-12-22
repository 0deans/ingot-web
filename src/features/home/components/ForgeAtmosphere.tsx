import { useReducedMotion } from "motion/react"
import AtmosphereWarpRegion from "@/shared/components/AtmosphereWarpRegion"

const HERO_WIDTH = 1344
const HERO_HEIGHT = 756

const SERVER_LEDS = [
	{
		left: "37.5%",
		top: "39.5%",
		color: "bg-emerald-glow shadow-[0_0_6px_rgba(52,211,153,0.9)]",
		delay: "0s",
		duration: "2.1s",
	},
	{
		left: "37.6%",
		top: "43.6%",
		color: "bg-amber shadow-[0_0_6px_rgba(255,197,102,0.9)]",
		delay: "0.7s",
		duration: "3.3s",
	},
	{
		left: "36.1%",
		top: "44.9%",
		color: "bg-emerald-glow shadow-[0_0_6px_rgba(52,211,153,0.9)]",
		delay: "1.4s",
		duration: "1.9s",
	},
	{
		left: "35.7%",
		top: "45.2%",
		color: "bg-emerald-glow shadow-[0_0_6px_rgba(52,211,153,0.9)]",
		delay: "0.3s",
		duration: "2.7s",
	},
	{
		left: "36.0%",
		top: "45.7%",
		color: "bg-amber shadow-[0_0_6px_rgba(255,197,102,0.9)]",
		delay: "1.8s",
		duration: "2.9s",
	},
] as const

const CHIMNEY_EMBERS = [
	{ left: "23.1%", top: "24.6%", delay: "0s", duration: "5.2s", size: "size-1" },
	{ left: "23.8%", top: "24.2%", delay: "1.0s", duration: "6.1s", size: "size-0.5" },
	{ left: "23.3%", top: "24.9%", delay: "2.1s", duration: "4.8s", size: "size-1" },
	{ left: "23.6%", top: "24.5%", delay: "3.1s", duration: "5.7s", size: "size-0.5" },
	{ left: "22.9%", top: "24.7%", delay: "4.0s", duration: "6.5s", size: "size-1" },
	{ left: "23.5%", top: "24.7%", delay: "1.6s", duration: "5.4s", size: "size-0.5" },
	{ left: "35.1%", top: "60.2%", delay: "0.7s", duration: "3.6s", size: "size-1" },
	{ left: "35.6%", top: "59.8%", delay: "1.9s", duration: "4.2s", size: "size-0.5" },
	{ left: "36.1%", top: "60.4%", delay: "2.9s", duration: "3.9s", size: "size-0.5" },
] as const

const FIREFLIES = [
	{ left: "9%", top: "24%", delay: "0.2s", duration: "7.2s", emerald: false },
	{ left: "15%", top: "17%", delay: "1.6s", duration: "8.0s", emerald: false },
	{ left: "19%", top: "13%", delay: "2.8s", duration: "8.4s", emerald: true },
	{ left: "44%", top: "19%", delay: "3.4s", duration: "6.8s", emerald: true },
	{ left: "51%", top: "27%", delay: "0.8s", duration: "7.9s", emerald: false },
	{ left: "63%", top: "38%", delay: "1.1s", duration: "9.1s", emerald: false },
	{ left: "77%", top: "24%", delay: "4.2s", duration: "7.6s", emerald: true },
	{ left: "89%", top: "52%", delay: "2.8s", duration: "8.9s", emerald: false },
] as const

const ForgeAtmosphere = () => {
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
				src="/art/hero-forge-1344.webp"
				imageWidth={HERO_WIDTH}
				imageHeight={HERO_HEIGHT}
				regionX={282}
				regionY={340}
				regionWidth={168}
				regionHeight={128}
				maskCenterX={366}
				maskCenterY={404}
				maskRadiusX={74}
				maskRadiusY={57}
				baseFrequency="0.06 0.14"
				baseFrequencyValues="0.06 0.14;0.085 0.21;0.05 0.12;0.06 0.14"
				duration="3.2s"
				scale={5}
				seed={7}
			/>
			<AtmosphereWarpRegion
				src="/art/hero-forge-1344.webp"
				imageWidth={HERO_WIDTH}
				imageHeight={HERO_HEIGHT}
				regionX={316}
				regionY={430}
				regionWidth={136}
				regionHeight={90}
				maskCenterX={384}
				maskCenterY={475}
				maskRadiusX={60}
				maskRadiusY={38}
				baseFrequency="0.07 0.15"
				baseFrequencyValues="0.07 0.15;0.09 0.22;0.06 0.13;0.07 0.15"
				duration="2.8s"
				scale={4}
				seed={13}
			/>
			<AtmosphereWarpRegion
				src="/art/hero-forge-1344.webp"
				imageWidth={HERO_WIDTH}
				imageHeight={HERO_HEIGHT}
				regionX={272}
				regionY={160}
				regionWidth={84}
				regionHeight={58}
				maskCenterX={314}
				maskCenterY={189}
				maskRadiusX={36}
				maskRadiusY={24}
				baseFrequency="0.08 0.16"
				baseFrequencyValues="0.08 0.16;0.1 0.22;0.07 0.14;0.08 0.16"
				duration="3.6s"
				scale={3.8}
				seed={19}
			/>
			<AtmosphereWarpRegion
				src="/art/hero-forge-1344.webp"
				imageWidth={HERO_WIDTH}
				imageHeight={HERO_HEIGHT}
				regionX={428}
				regionY={432}
				regionWidth={100}
				regionHeight={68}
				maskCenterX={478}
				maskCenterY={466}
				maskRadiusX={44}
				maskRadiusY={28}
				baseFrequency="0.09 0.18"
				baseFrequencyValues="0.09 0.18;0.11 0.24;0.08 0.15;0.09 0.18"
				duration="4.1s"
				scale={2.6}
				seed={23}
			/>

			<div className="absolute top-[54.5%] left-[27.2%] aspect-square w-[22%] animate-forge-flicker rounded-full bg-[radial-gradient(circle_closest-side,rgba(255,148,36,0.34)_0%,rgba(237,102,24,0.12)_46%,transparent_100%)] mix-blend-screen will-change-[transform,opacity]" />
			<div className="absolute top-[53.4%] left-[27%] aspect-square w-[8%] animate-forge-flicker rounded-full bg-[radial-gradient(circle_closest-side,rgba(255,226,138,0.38)_0%,rgba(255,140,29,0.14)_48%,transparent_100%)] mix-blend-screen will-change-[transform,opacity] [animation-delay:0.4s] [animation-duration:1.7s]" />
			<div className="absolute top-[62.8%] left-[28.6%] aspect-square w-[6.5%] animate-forge-flicker rounded-full bg-[radial-gradient(circle_closest-side,rgba(255,188,82,0.32)_0%,rgba(237,92,16,0.1)_52%,transparent_100%)] mix-blend-screen will-change-[transform,opacity] [animation-delay:1.1s] [animation-duration:2.1s]" />
			<div className="absolute top-[25%] left-[23.4%] aspect-square w-[4.5%] animate-forge-flicker rounded-full bg-[radial-gradient(circle_closest-side,rgba(255,196,94,0.36)_0%,rgba(255,140,29,0.1)_54%,transparent_100%)] mix-blend-screen will-change-[transform,opacity] [animation-delay:0.8s] [animation-duration:1.9s]" />
			<div className="absolute top-[61.6%] left-[35.6%] aspect-square w-[10%] animate-ingot-pulse rounded-full bg-[radial-gradient(circle_closest-side,rgba(255,206,118,0.36)_0%,rgba(255,140,29,0.12)_48%,transparent_100%)] mix-blend-screen will-change-[transform,opacity]" />
			<div className="absolute top-[53%] left-[12.4%] aspect-square w-[7%] animate-lantern-breathe rounded-full bg-[radial-gradient(circle_closest-side,rgba(255,197,102,0.32)_0%,rgba(255,170,70,0.08)_54%,transparent_100%)] mix-blend-screen will-change-[transform,opacity]" />
			<div className="absolute top-[46.9%] left-[50.7%] aspect-square w-[7%] animate-lantern-breathe rounded-full bg-[radial-gradient(circle_closest-side,rgba(255,197,102,0.3)_0%,rgba(255,170,70,0.08)_54%,transparent_100%)] mix-blend-screen will-change-[transform,opacity] [animation-delay:1.5s]" />
			<div className="absolute top-[33.5%] left-[31%] aspect-square w-[6%] animate-beacon-pulse rounded-full bg-[radial-gradient(circle_closest-side,rgba(52,211,153,0.32)_0%,rgba(52,211,153,0.08)_54%,transparent_100%)] mix-blend-screen will-change-[transform,opacity]" />
			<div className="absolute top-[41.6%] left-[47.5%] aspect-square w-[6%] animate-beacon-pulse rounded-full bg-[radial-gradient(circle_closest-side,rgba(52,211,153,0.3)_0%,rgba(52,211,153,0.08)_54%,transparent_100%)] mix-blend-screen will-change-[transform,opacity] [animation-delay:2.1s]" />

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

export default ForgeAtmosphere
