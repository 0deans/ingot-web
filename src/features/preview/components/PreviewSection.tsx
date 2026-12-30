import { Monitor, Smartphone } from "lucide-react"
import { m } from "motion/react"
import PreviewBackdrop from "@/features/preview/components/PreviewBackdrop"
import PreviewGallery from "@/features/preview/components/PreviewGallery"
import { forgeEase } from "@/features/shell/components/SiteMotion"
import SectionHeading from "@/shared/components/SectionHeading"
import { useBelowFoldReveal } from "@/shared/hooks/useBelowFoldReveal"

const PREVIEW_HIGHLIGHTS = [
	{
		artwork: "/responsive/spot-chest-144.webp",
		title: "Modrinth & CurseForge",
		detail: "Browse packs, mods & shaders",
	},
	{
		artwork: "/responsive/spot-map-144.webp",
		title: "Live World Map",
		detail: "Real-time Companion view",
	},
	{
		artwork: "/responsive/spot-pairing-144.webp",
		title: "QR Device Pairing",
		detail: "2-min invites, LAN or relay",
	},
] as const

const BADGE_VARIANTS = {
	hidden: { opacity: 0, y: 10 },
	visible: {
		opacity: 1,
		y: 0,
		transition: { duration: 0.36, delay: 0.16, ease: forgeEase },
	},
}

const HIGHLIGHT_VARIANTS = {
	hidden: { opacity: 0, y: 12, scale: 0.98 },
	visible: (index: number) => {
		return {
			opacity: 1,
			y: 0,
			scale: 1,
			transition: { duration: 0.34, delay: 0.08 + index * 0.06, ease: forgeEase },
		}
	},
}

const PreviewSection = () => {
	const badgeReveal = useBelowFoldReveal<HTMLDivElement>()
	const highlightsReveal = useBelowFoldReveal<HTMLDivElement>()

	return (
		<section id="preview" className="relative isolate scroll-mt-10 overflow-clip bg-forest-ink">
			<PreviewBackdrop />

			<div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
				<div className="mb-7 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
					<SectionHeading
						eyebrow="App preview"
						title="One forge for play and hosting."
						description="Explore real desktop and Android captures from Ingot. Switch tabs to preview instances, local servers, themes, and paired remote control."
						accent="emerald"
					/>
					<m.div
						ref={badgeReveal.ref}
						variants={BADGE_VARIANTS}
						initial={false}
						animate={badgeReveal.animate}
						className="inline-flex shrink-0 items-center gap-2 self-start rounded-sm border border-forest-edge-hi/75 bg-forest-panel/85 px-3 py-1.5 font-pixel text-[11px] text-cream-soft lg:self-auto"
					>
						<Monitor className="size-3.5 text-amber" aria-hidden="true" />
						<span className="size-1.5 rounded-full bg-emerald-glow" aria-hidden="true" />
						<Smartphone className="size-3.5 text-emerald-glow" aria-hidden="true" />
						<span>Live parity</span>
					</m.div>
				</div>

				<PreviewGallery />

				<m.div
					ref={highlightsReveal.ref}
					initial={false}
					animate={highlightsReveal.animate}
					className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3"
				>
					{PREVIEW_HIGHLIGHTS.map((item, index) => {
						return (
							<m.div
								key={item.title}
								custom={index}
								variants={HIGHLIGHT_VARIANTS}
								className="group flex items-center gap-3 rounded-sm border border-forest-edge-hi/70 bg-forest-panel/80 px-3.5 py-2.5 transition-[border-color,background-color,translate] duration-150 hover:-translate-y-0.5 hover:border-amber/50 hover:bg-forest-raised/90"
							>
								<img
									src={item.artwork}
									alt=""
									width={44}
									height={44}
									loading="lazy"
									decoding="async"
									className="size-11 shrink-0 rounded-xs mask-[radial-gradient(closest-side,black_58%,transparent_100%)] object-cover mix-blend-lighten transition-transform duration-150 group-hover:scale-105"
								/>
								<div className="min-w-0 leading-tight">
									<p className="truncate font-pixel text-[11px] text-cream">{item.title}</p>
									<p className="mt-0.5 truncate font-mono text-[10px] text-sage">{item.detail}</p>
								</div>
							</m.div>
						)
					})}
				</m.div>
			</div>
		</section>
	)
}

export default PreviewSection
