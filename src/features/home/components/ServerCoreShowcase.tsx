import { AnimatePresence, m, useReducedMotion } from "motion/react"
import { useState } from "react"
import type { EngineAccent, ServerCoreItem } from "@/features/home/data/enginesData"
import { forgeEase } from "@/features/shell/components/SiteMotion"
import { useBelowFoldReveal } from "@/shared/hooks/useBelowFoldReveal"
import { cn } from "@/shared/lib/utils"

export interface AccentStyle {
	socket: string
	hoverBorder: string
	activeBorder: string
	rail: string
	led: string
	glow: string
	tag: string
}

export const ENGINE_ACCENT_STYLES: Record<EngineAccent, AccentStyle> = {
	grass: {
		socket: "bg-[#6fbf5a]/14 ring-[#6fbf5a]/30",
		hoverBorder: "hover:border-[#6fbf5a]/55",
		activeBorder: "border-[#6fbf5a]/65",
		rail: "bg-[#6fbf5a]/85",
		led: "bg-[#6fbf5a] shadow-[0_0_8px_#6fbf5a]",
		glow: "bg-[radial-gradient(circle_closest-side,rgba(111,191,90,0.22)_0%,transparent_100%)]",
		tag: "border-[#6fbf5a]/30 bg-[#6fbf5a]/10 text-[#9ce088]",
	},
	parchment: {
		socket: "bg-[#dbc5a0]/14 ring-[#dbc5a0]/30",
		hoverBorder: "hover:border-[#dbc5a0]/55",
		activeBorder: "border-[#dbc5a0]/65",
		rail: "bg-[#dbc5a0]/85",
		led: "bg-[#dbc5a0] shadow-[0_0_8px_#dbc5a0]",
		glow: "bg-[radial-gradient(circle_closest-side,rgba(219,197,160,0.2)_0%,transparent_100%)]",
		tag: "border-[#dbc5a0]/30 bg-[#dbc5a0]/10 text-[#ead9bc]",
	},
	violet: {
		socket: "bg-[#a86ff7]/14 ring-[#a86ff7]/30",
		hoverBorder: "hover:border-[#a86ff7]/55",
		activeBorder: "border-[#a86ff7]/65",
		rail: "bg-[#a86ff7]/85",
		led: "bg-[#a86ff7] shadow-[0_0_8px_#a86ff7]",
		glow: "bg-[radial-gradient(circle_closest-side,rgba(168,111,247,0.24)_0%,transparent_100%)]",
		tag: "border-[#a86ff7]/30 bg-[#a86ff7]/10 text-[#cca4ff]",
	},
	copper: {
		socket: "bg-[#ef7f3e]/14 ring-[#ef7f3e]/30",
		hoverBorder: "hover:border-[#ef7f3e]/55",
		activeBorder: "border-[#ef7f3e]/65",
		rail: "bg-[#ef7f3e]/85",
		led: "bg-[#ef7f3e] shadow-[0_0_8px_#ef7f3e]",
		glow: "bg-[radial-gradient(circle_closest-side,rgba(239,127,62,0.24)_0%,transparent_100%)]",
		tag: "border-[#ef7f3e]/30 bg-[#ef7f3e]/10 text-[#ffab76]",
	},
	steel: {
		socket: "bg-[#7c9ee8]/14 ring-[#7c9ee8]/30",
		hoverBorder: "hover:border-[#7c9ee8]/55",
		activeBorder: "border-[#7c9ee8]/65",
		rail: "bg-[#7c9ee8]/85",
		led: "bg-[#7c9ee8] shadow-[0_0_8px_#7c9ee8]",
		glow: "bg-[radial-gradient(circle_closest-side,rgba(124,158,232,0.24)_0%,transparent_100%)]",
		tag: "border-[#7c9ee8]/30 bg-[#7c9ee8]/10 text-[#a9c3fa]",
	},
	indigo: {
		socket: "bg-[#9a86ff]/14 ring-[#9a86ff]/30",
		hoverBorder: "hover:border-[#9a86ff]/55",
		activeBorder: "border-[#9a86ff]/65",
		rail: "bg-[#9a86ff]/85",
		led: "bg-[#9a86ff] shadow-[0_0_8px_#9a86ff]",
		glow: "bg-[radial-gradient(circle_closest-side,rgba(154,134,255,0.26)_0%,transparent_100%)]",
		tag: "border-[#9a86ff]/30 bg-[#9a86ff]/10 text-[#c1b4ff]",
	},
	slate: {
		socket: "bg-[#8fa899]/14 ring-[#8fa899]/30",
		hoverBorder: "hover:border-[#8fa899]/55",
		activeBorder: "border-[#8fa899]/65",
		rail: "bg-[#8fa899]/80",
		led: "bg-[#8fa899] shadow-[0_0_8px_#8fa899]",
		glow: "bg-[radial-gradient(circle_closest-side,rgba(143,168,153,0.2)_0%,transparent_100%)]",
		tag: "border-[#8fa899]/30 bg-[#8fa899]/10 text-[#bdd1c5]",
	},
	frost: {
		socket: "bg-[#e8edf2]/12 ring-[#e8edf2]/25",
		hoverBorder: "hover:border-[#e8edf2]/50",
		activeBorder: "border-[#e8edf2]/60",
		rail: "bg-[#e8edf2]/80",
		led: "bg-[#e8edf2] shadow-[0_0_8px_#e8edf2]",
		glow: "bg-[radial-gradient(circle_closest-side,rgba(232,237,242,0.18)_0%,transparent_100%)]",
		tag: "border-[#e8edf2]/25 bg-[#e8edf2]/8 text-[#e8edf2]",
	},
	amethyst: {
		socket: "bg-[#c27be8]/14 ring-[#c27be8]/30",
		hoverBorder: "hover:border-[#c27be8]/55",
		activeBorder: "border-[#c27be8]/65",
		rail: "bg-[#c27be8]/85",
		led: "bg-[#c27be8] shadow-[0_0_8px_#c27be8]",
		glow: "bg-[radial-gradient(circle_closest-side,rgba(194,123,232,0.24)_0%,transparent_100%)]",
		tag: "border-[#c27be8]/30 bg-[#c27be8]/10 text-[#dfb0f7]",
	},
	mint: {
		socket: "bg-[#4ade80]/14 ring-[#4ade80]/30",
		hoverBorder: "hover:border-[#4ade80]/55",
		activeBorder: "border-[#4ade80]/65",
		rail: "bg-[#4ade80]/85",
		led: "bg-[#4ade80] shadow-[0_0_8px_#4ade80]",
		glow: "bg-[radial-gradient(circle_closest-side,rgba(74,222,128,0.24)_0%,transparent_100%)]",
		tag: "border-[#4ade80]/30 bg-[#4ade80]/10 text-[#86efac]",
	},
	pumpkin: {
		socket: "bg-[#f97316]/14 ring-[#f97316]/30",
		hoverBorder: "hover:border-[#f97316]/55",
		activeBorder: "border-[#f97316]/65",
		rail: "bg-[#f97316]/90",
		led: "bg-[#f97316] shadow-[0_0_8px_#f97316]",
		glow: "bg-[radial-gradient(circle_closest-side,rgba(249,115,22,0.26)_0%,transparent_100%)]",
		tag: "border-[#f97316]/30 bg-[#f97316]/10 text-[#fdba74]",
	},
}

interface CoreDetailContentProps {
	core: ServerCoreItem
	asHeading?: boolean
}

const CoreDetailContent = ({ core, asHeading = true }: CoreDetailContentProps) => {
	const accent = ENGINE_ACCENT_STYLES[core.accent]

	return (
		<div className="flex h-full flex-col justify-between gap-3">
			<div className="flex items-center justify-between gap-3">
				<div className="flex min-w-0 items-center gap-3">
					<div
						className={cn(
							"flex size-10 shrink-0 items-center justify-center rounded-md ring-1",
							accent.socket,
						)}
					>
						<img
							src={core.icon}
							alt=""
							width={24}
							height={24}
							loading="lazy"
							decoding="async"
							className={cn("size-6 object-contain", core.pixelated && "pixel-art")}
						/>
					</div>
					<div className="min-w-0 leading-tight">
						{asHeading ? (
							<h4 className="display-crisp text-[26px] leading-none text-cream">{core.name}</h4>
						) : (
							<p className="display-crisp text-[26px] leading-none text-cream">{core.name}</p>
						)}
						<p className="mt-1 font-mono text-[10px] text-sage">{core.note}</p>
					</div>
				</div>
				<span className="inline-flex shrink-0 items-center gap-1.5 font-pixel text-[10px] text-emerald-glow uppercase">
					<span className={cn("size-1.5 rounded-full", accent.led)} aria-hidden="true" />
					Ready
				</span>
			</div>

			<p className="text-xs leading-relaxed text-cream-soft sm:text-[13px]">{core.summary}</p>

			<div className="flex flex-wrap gap-1.5">
				{core.tags.map((tag) => {
					return (
						<span
							key={tag}
							className={cn(
								"rounded-xs border px-2 py-0.5 font-pixel text-[10px] tracking-wide",
								accent.tag,
							)}
						>
							{tag}
						</span>
					)
				})}
			</div>
		</div>
	)
}

const CARD_MARGIN = "0px 0px -56px 0px"

const SHOWCASE_CARD_VARIANTS = {
	hidden: { opacity: 0, y: 24, scale: 0.96 },
	visible: {
		opacity: 1,
		y: 0,
		scale: 1,
		transition: {
			duration: 0.44,
			ease: forgeEase,
			delayChildren: 0.06,
			staggerChildren: 0.025,
		},
	},
}

const CORE_TILE_VARIANTS = {
	hidden: { opacity: 0, y: 10, scale: 0.96 },
	visible: {
		opacity: 1,
		y: 0,
		scale: 1,
		transition: { duration: 0.28, ease: forgeEase },
	},
}

const INSPECTOR_VARIANTS = {
	hidden: { opacity: 0, y: 10 },
	visible: {
		opacity: 1,
		y: 0,
		transition: { duration: 0.34, ease: forgeEase },
	},
}

interface ServerCoreShowcaseProps {
	items: readonly ServerCoreItem[]
}

const ServerCoreShowcase = ({ items }: ServerCoreShowcaseProps) => {
	const reveal = useBelowFoldReveal<HTMLDivElement>({ rootMargin: CARD_MARGIN })
	const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "paper")

	const reduced = useReducedMotion()

	const activeCore =
		items.find((item) => {
			return item.id === activeId
		}) ?? items[0]

	if (!activeCore) {
		return null
	}

	const activeAccent = ENGINE_ACCENT_STYLES[activeCore.accent]

	return (
		<m.div
			ref={reveal.ref}
			variants={SHOWCASE_CARD_VARIANTS}
			initial={false}
			animate={reveal.animate}
			className="pixel-shadow grid grid-cols-1 overflow-hidden rounded-md border border-forest-edge-hi/80 bg-forest-panel/90 lg:grid-cols-12"
		>
			<div
				role="group"
				aria-label="Select a server core to inspect"
				className="grid grid-cols-2 gap-1.5 bg-forest-void/65 p-2.5 sm:grid-cols-5 lg:col-span-7 lg:border-r lg:border-forest-edge/80 lg:p-3"
			>
				{items.map((core) => {
					const isActive = core.id === activeCore.id
					const accent = ENGINE_ACCENT_STYLES[core.accent]

					return (
						<m.button
							key={core.id}
							type="button"
							aria-pressed={isActive}
							onClick={() => {
								setActiveId(core.id)
							}}
							onMouseEnter={() => {
								setActiveId(core.id)
							}}
							onFocus={() => {
								setActiveId(core.id)
							}}
							variants={CORE_TILE_VARIANTS}
							className={cn(
								"group relative flex cursor-pointer flex-col items-center justify-center gap-1.5 overflow-hidden rounded-[5px] border px-2 py-2.5 text-center transition-[border-color,background-color] duration-100 outline-none focus-visible:ring-1 focus-visible:ring-amber",
								isActive
									? cn("bg-forest-raised", accent.activeBorder)
									: cn(
											"border-transparent bg-forest-panel/60 hover:bg-forest-raised/70",
											accent.hoverBorder,
										),
							)}
						>
							{isActive && (
								<span
									aria-hidden="true"
									className={cn(
										"pointer-events-none absolute inset-x-2 top-0 h-0.5 rounded-b-full",
										accent.rail,
									)}
								/>
							)}
							<div
								className={cn(
									"flex size-8 items-center justify-center rounded-sm ring-1 transition-transform duration-150",
									accent.socket,
									isActive ? "scale-105" : "group-hover:scale-105",
								)}
							>
								<img
									src={core.icon}
									alt=""
									width={18}
									height={18}
									loading="lazy"
									decoding="async"
									className={cn("size-4.5 object-contain", core.pixelated && "pixel-art")}
								/>
							</div>
							<span
								className={cn(
									"truncate font-pixel text-[11px]",
									isActive ? "text-cream" : "text-cream-soft group-hover:text-cream",
								)}
							>
								{core.name}
							</span>
						</m.button>
					)
				})}
			</div>

			<div className="relative overflow-hidden border-t border-forest-edge/80 p-4 sm:p-5 lg:col-span-5 lg:border-t-0">
				<div
					aria-hidden="true"
					className={cn(
						"pointer-events-none absolute -top-12 -right-12 aspect-square w-48 rounded-full opacity-75 transition-opacity duration-300",
						activeAccent.glow,
					)}
				/>

				<m.div variants={INSPECTOR_VARIANTS} className="relative z-10 grid h-full">
					{/* Hidden stack locks inspector height to the tallest core summary so hover/click never jumps. */}
					{items.map((core) => {
						return (
							<div
								key={core.id}
								aria-hidden="true"
								className="pointer-events-none invisible col-start-1 row-start-1 select-none"
							>
								<CoreDetailContent core={core} asHeading={false} />
							</div>
						)
					})}

					<AnimatePresence mode="wait" initial={false}>
						<m.div
							key={activeCore.id}
							initial={reduced ? false : { opacity: 0, y: 5 }}
							animate={{
								opacity: 1,
								y: 0,
								transition: { duration: reduced ? 0 : 0.16, ease: forgeEase },
							}}
							exit={{
								opacity: 0,
								y: -4,
								transition: { duration: reduced ? 0 : 0.1, ease: "easeIn" },
							}}
							className="col-start-1 row-start-1"
						>
							<CoreDetailContent core={activeCore} />
						</m.div>
					</AnimatePresence>
				</m.div>
			</div>
		</m.div>
	)
}

export default ServerCoreShowcase
