import {
	Activity,
	Archive,
	Camera,
	History,
	Languages,
	LayoutGrid,
	QrCode,
	ShieldCheck,
	UserCheck,
	Wifi,
} from "lucide-react"
import { m } from "motion/react"
import { lazy } from "react"
import ServerCoreShowcase, {
	ENGINE_ACCENT_STYLES,
} from "@/features/home/components/ServerCoreShowcase"
import { CAPABILITY_PILLARS, REMOTE_GRANT_LEVELS } from "@/features/home/data/capabilitiesData"
import { CLIENT_LOADERS, SERVER_CORES, type EngineItem } from "@/features/home/data/enginesData"
import { forgeEase } from "@/features/shell/components/SiteMotion"
import DeferredBackdrop from "@/shared/components/DeferredBackdrop"
import SectionHeading from "@/shared/components/SectionHeading"
import { useBelowFoldReveal } from "@/shared/hooks/useBelowFoldReveal"
import { cn } from "@/shared/lib/utils"

const EnginesBackdrop = lazy(() => {
	return import("@/features/home/components/EnginesBackdrop")
})

interface RowHeaderProps {
	title: string
	countLabel: string
}

const ROW_LINE_VARIANTS = {
	hidden: { scaleX: 0 },
	visible: {
		scaleX: 1,
		transition: { duration: 0.45, ease: forgeEase },
	},
}

const CLIENT_TILE_VARIANTS = {
	hidden: { opacity: 0, y: 14, scale: 0.96 },
	visible: (index: number) => {
		return {
			opacity: 1,
			y: 0,
			scale: 1,
			transition: { duration: 0.34, delay: index * 0.045, ease: forgeEase },
		}
	},
}

const RowHeader = ({ title, countLabel }: RowHeaderProps) => {
	const reveal = useBelowFoldReveal<HTMLSpanElement>()

	return (
		<div className="relative flex items-baseline justify-between gap-4 pb-2">
			<h3 className="font-pixel text-xs tracking-[0.12em] text-cream uppercase [text-shadow:0_1px_10px_rgba(0,0,0,0.9)]">
				{title}
			</h3>
			<span className="font-mono text-[11px] text-cream-soft [text-shadow:0_1px_10px_rgba(0,0,0,0.95)]">
				{countLabel}
			</span>
			<m.span
				ref={reveal.ref}
				aria-hidden="true"
				variants={ROW_LINE_VARIANTS}
				initial={false}
				animate={reveal.animate}
				className="absolute inset-x-0 bottom-0 h-px origin-left bg-forest-edge"
			/>
		</div>
	)
}

interface EngineGridProps {
	items: readonly EngineItem[]
}

const ClientPedestalRow = ({ items }: EngineGridProps) => {
	const reveal = useBelowFoldReveal<HTMLUListElement>()

	return (
		<div className="space-y-3.5">
			<RowHeader title="Client engines & loaders" countLabel="7 supported" />

			<m.ul
				ref={reveal.ref}
				initial={false}
				animate={reveal.animate}
				className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7"
			>
				{items.map((item, index) => {
					const accent = ENGINE_ACCENT_STYLES[item.accent]
					return (
						<m.li
							key={"client-" + item.id}
							custom={index}
							variants={CLIENT_TILE_VARIANTS}
							className={cn(
								"group relative flex flex-col items-center gap-2.5 overflow-hidden rounded-md border border-forest-edge-hi/75 bg-forest-panel/85 px-2.5 py-4 text-center shadow-[inset_0_1px_0_rgba(243,230,199,0.06)] transition-[border-color,background-color,translate] duration-150 hover:-translate-y-1 hover:bg-forest-raised",
								accent.hoverBorder,
								index === items.length - 1 && "col-span-2 sm:col-span-1",
							)}
						>
							<span
								aria-hidden="true"
								className={cn(
									"pointer-events-none absolute -top-6 left-1/2 aspect-square w-24 -translate-x-1/2 rounded-full opacity-40 transition-opacity duration-200 group-hover:opacity-100",
									accent.glow,
								)}
							/>
							<div
								className={cn(
									"relative flex size-11 items-center justify-center rounded-md ring-1 transition-transform duration-150 group-hover:scale-105",
									accent.socket,
								)}
							>
								<img
									src={item.icon}
									alt=""
									width={26}
									height={26}
									loading="lazy"
									decoding="async"
									className={cn("size-6.5 object-contain", item.pixelated && "pixel-art")}
								/>
							</div>
							<div className="relative min-w-0 leading-tight">
								<p className="truncate text-[13px] font-semibold text-cream">{item.name}</p>
								<p className="mt-0.5 truncate font-mono text-[10px] text-sage">{item.note}</p>
							</div>
						</m.li>
					)
				})}
			</m.ul>
		</div>
	)
}

const PILLAR_FEATURE_ICONS: Record<string, readonly (typeof Activity)[]> = {
	launcher: [History, Archive, UserCheck, Camera],
	hosting: [Activity, ShieldCheck, Languages, LayoutGrid],
}

const CARD_MARGIN = "0px 0px -56px 0px"

const createCardVariants = (delay = 0, stagger = 0.04) => {
	return {
		hidden: { opacity: 0, y: 24, scale: 0.96 },
		visible: {
			opacity: 1,
			y: 0,
			scale: 1,
			transition: {
				duration: 0.44,
				delay,
				ease: forgeEase,
				delayChildren: delay + 0.06,
				staggerChildren: stagger,
			},
		},
	}
}

const REMOTE_CARD_VARIANTS = createCardVariants(0, 0.035)

const CARD_ITEM_VARIANTS = {
	hidden: { opacity: 0, y: 8 },
	visible: {
		opacity: 1,
		y: 0,
		transition: { duration: 0.28, ease: forgeEase },
	},
}

const CARD_SLIDE_VARIANTS = {
	hidden: { opacity: 0, x: -6 },
	visible: {
		opacity: 1,
		x: 0,
		transition: { duration: 0.26, ease: forgeEase },
	},
}

const CARD_ART_VARIANTS = {
	hidden: { opacity: 0, scale: 0.9 },
	visible: {
		opacity: 1,
		scale: 1,
		transition: { duration: 0.36, ease: forgeEase },
	},
}

const CARD_GRANT_VARIANTS = {
	hidden: { opacity: 0, y: 10, scale: 0.96 },
	visible: {
		opacity: 1,
		y: 0,
		scale: 1,
		transition: { duration: 0.28, ease: forgeEase },
	},
}

const SupportedEnginesSection = () => {
	const pillarsReveal = useBelowFoldReveal<HTMLDivElement>({ rootMargin: CARD_MARGIN })
	const remoteReveal = useBelowFoldReveal<HTMLDivElement>({ rootMargin: CARD_MARGIN })

	return (
		<section id="engines" className="relative isolate scroll-mt-10 overflow-clip bg-forest-ink">
			<DeferredBackdrop className="-z-10">
				<EnginesBackdrop />
			</DeferredBackdrop>

			<div className="mx-auto w-full max-w-6xl space-y-10 px-5 py-16 sm:space-y-12 sm:px-8 sm:py-20 lg:py-24">
				<div className="space-y-8">
					<SectionHeading
						eyebrow="Engines & cores"
						title="Every loader you play. Every core you host."
						description="Built directly into Ingot with native version picking, mod & plugin management, and safe per-instance isolation."
						accent="amber"
					/>

					<div className="space-y-7">
						<ClientPedestalRow items={CLIENT_LOADERS} />
						<div className="space-y-3.5">
							<RowHeader title="Server cores" countLabel="10 supported" />
							<ServerCoreShowcase items={SERVER_CORES} />
						</div>
					</div>
				</div>

				<m.div
					ref={pillarsReveal.ref}
					initial={false}
					animate={pillarsReveal.animate}
					className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-5"
				>
					{CAPABILITY_PILLARS.map((pillar, index) => {
						const isEmerald = pillar.accent === "emerald"
						const cardVariants = createCardVariants(index * 0.08, 0.035)
						return (
							<m.article
								key={pillar.id}
								variants={cardVariants}
								className={cn(
									"pixel-shadow relative flex flex-col justify-between gap-4 overflow-hidden rounded-sm border border-t-2 border-forest-edge-hi bg-forest-panel/90 p-5",
									isEmerald ? "border-t-emerald-glow/60" : "border-t-amber/60",
								)}
							>
								<div
									aria-hidden="true"
									className={cn(
										"pointer-events-none absolute -top-10 -right-10 aspect-square w-40 rounded-full",
										isEmerald
											? "bg-[radial-gradient(circle_closest-side,rgba(52,211,153,0.1)_0%,transparent_100%)]"
											: "bg-[radial-gradient(circle_closest-side,rgba(255,176,72,0.1)_0%,transparent_100%)]",
									)}
								/>

								<div className="relative z-10 flex flex-col gap-4">
									<div className="flex items-center justify-between gap-4">
										<div className="space-y-1">
											<m.span
												variants={CARD_ITEM_VARIANTS}
												className={cn(
													"inline-block font-pixel text-[10px] tracking-[0.14em] uppercase",
													isEmerald ? "text-emerald-glow" : "text-amber",
												)}
											>
												{pillar.eyebrow}
											</m.span>
											<m.h3
												variants={CARD_ITEM_VARIANTS}
												className="display-crisp text-[28px] leading-[0.96] text-cream sm:text-[32px]"
											>
												{pillar.title}
											</m.h3>
										</div>
										<m.img
											variants={CARD_ART_VARIANTS}
											src={pillar.artwork}
											alt=""
											width={72}
											height={72}
											loading="lazy"
											decoding="async"
											className="size-16 shrink-0 rounded-sm mask-[radial-gradient(closest-side,black_55%,transparent_100%)] object-cover mix-blend-lighten sm:size-18"
										/>
									</div>

									<ul className="space-y-2 border-t border-forest-edge/80 pt-3.5">
										{pillar.features.map((feature, featureIndex) => {
											const FeatureIcon =
												PILLAR_FEATURE_ICONS[pillar.id]?.[featureIndex] ?? Activity
											return (
												<m.li
													key={feature}
													variants={CARD_SLIDE_VARIANTS}
													className="flex items-center gap-2.5 text-[13px] leading-snug text-cream-soft"
												>
													<span
														aria-hidden="true"
														className={cn(
															"flex size-5 shrink-0 items-center justify-center rounded-xs ring-1",
															isEmerald
																? "bg-emerald-glow/10 ring-emerald-glow/25"
																: "bg-amber/10 ring-amber/25",
														)}
													>
														<FeatureIcon
															className={cn(
																"size-3",
																isEmerald ? "text-emerald-glow" : "text-amber",
															)}
														/>
													</span>
													<span>{feature}</span>
												</m.li>
											)
										})}
									</ul>
								</div>

								<m.div
									variants={CARD_ITEM_VARIANTS}
									className="relative z-10 flex items-center gap-3 rounded-sm border border-forest-edge/80 bg-forest-void/70 px-3 py-2"
								>
									<img
										src={pillar.highlight.artwork}
										alt=""
										width={44}
										height={44}
										loading="lazy"
										decoding="async"
										className="size-11 shrink-0 rounded-xs mask-[radial-gradient(closest-side,black_58%,transparent_100%)] object-cover mix-blend-lighten"
									/>
									<div className="min-w-0">
										<p className="font-pixel text-[11px] leading-snug text-cream">
											{pillar.highlight.title}
										</p>
										<p className="mt-0.5 font-mono text-[10px] leading-snug text-sage">
											{pillar.highlight.detail}
										</p>
									</div>
								</m.div>
							</m.article>
						)
					})}
				</m.div>

				<m.div
					ref={remoteReveal.ref}
					id="remote-highlight"
					variants={REMOTE_CARD_VARIANTS}
					initial={false}
					animate={remoteReveal.animate}
					className="pixel-shadow relative scroll-mt-24 overflow-hidden rounded-sm border border-emerald-glow/30 bg-[linear-gradient(135deg,rgba(22,33,26,0.92),rgba(13,26,20,0.92))] p-5 sm:p-6"
				>
					<div
						aria-hidden="true"
						className="pointer-events-none absolute top-[20%] left-[92%] aspect-square w-64 animate-beacon-pulse rounded-full bg-[radial-gradient(circle_closest-side,rgba(52,211,153,0.18)_0%,rgba(52,211,153,0.05)_52%,transparent_100%)]"
					/>
					<div className="relative z-10 grid grid-cols-1 items-center gap-5 lg:grid-cols-12 lg:gap-6">
						<div className="flex items-center gap-4 lg:col-span-6">
							<m.img
								variants={CARD_ART_VARIANTS}
								src="/art/spot-pairing-256.webp"
								alt=""
								width={96}
								height={96}
								loading="lazy"
								decoding="async"
								className="hidden size-20 shrink-0 rounded-sm mask-[radial-gradient(closest-side,black_58%,transparent_100%)] object-cover mix-blend-lighten sm:block sm:size-24"
							/>
							<div className="min-w-0 space-y-2">
								<m.div
									variants={CARD_ITEM_VARIANTS}
									className="inline-flex items-center gap-1.5 font-pixel text-[10px] tracking-[0.14em] text-emerald-glow uppercase"
								>
									<QrCode className="size-3.5" aria-hidden="true" />
									<span>Paired devices</span>
								</m.div>
								<m.h3
									variants={CARD_ITEM_VARIANTS}
									className="display-crisp text-3xl leading-[0.95] text-cream sm:text-[34px]"
								>
									Control it from anywhere.
								</m.h3>
								<m.p
									variants={CARD_ITEM_VARIANTS}
									className="max-w-md text-xs leading-relaxed text-sage sm:text-[13px]"
								>
									Pair via 2-minute invite or QR code. LAN-only or relay with an append-only audit
									log.
								</m.p>
								<m.div
									variants={CARD_ITEM_VARIANTS}
									className="flex flex-wrap gap-3.5 pt-0.5 font-pixel text-[10px] text-cream-soft"
								>
									<span className="inline-flex items-center gap-1.5">
										<Wifi className="size-3 text-emerald-glow" aria-hidden="true" />
										LAN-only or relay
									</span>
									<span className="inline-flex items-center gap-1.5">
										<ShieldCheck className="size-3 text-amber" aria-hidden="true" />
										Revoke anytime
									</span>
								</m.div>
							</div>
						</div>

						<div className="grid grid-cols-2 gap-2 lg:col-span-6">
							{REMOTE_GRANT_LEVELS.map((grant, index) => {
								return (
									<m.div
										key={grant.name}
										variants={CARD_GRANT_VARIANTS}
										className="rounded-sm border border-forest-edge/90 bg-forest-void/75 px-3 py-2.5 transition-[border-color,background-color,translate] duration-150 hover:-translate-y-0.5 hover:border-emerald-glow/45 hover:bg-forest-raised/85"
									>
										<div className="flex items-center justify-between gap-2">
											<span className="inline-flex items-center gap-1.5 font-pixel text-[11px] tracking-wide text-cream uppercase">
												<span
													className={cn("size-1.5 rounded-full", grant.dotClass)}
													aria-hidden="true"
												/>
												{grant.name}
											</span>
											<span className="font-mono text-[10px] text-emerald-glow/85">
												0{index + 1}
											</span>
										</div>
										<p className="mt-1 text-[11px] leading-snug text-sage">{grant.detail}</p>
									</m.div>
								)
							})}
						</div>
					</div>
				</m.div>
			</div>
		</section>
	)
}

export default SupportedEnginesSection
