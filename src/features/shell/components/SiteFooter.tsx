import { m } from "motion/react"
import FooterIllustration from "@/features/shell/components/FooterIllustration"
import FooterLinksGrid from "@/features/shell/components/FooterLinksGrid"
import { brandTilt, MotionLink } from "@/features/shell/components/SiteMotion"
import { FOOTER_PLATFORM_BADGES } from "@/features/shell/data/footerData"

const SiteFooter = () => {
	return (
		<footer className="relative overflow-clip bg-forest-void text-cream">
			<FooterIllustration />

			<div className="relative bg-forest-void">
				<div className="mx-auto grid w-full max-w-400 grid-cols-1 gap-10 px-5 pt-12 pb-14 sm:grid-cols-2 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-14 lg:pt-14 lg:pb-16 xl:px-20">
					<div className="space-y-5 sm:col-span-2 lg:col-span-5">
						<MotionLink
							to="/"
							whileHover="hover"
							className="inline-flex items-center gap-3 text-cream no-underline"
						>
							<m.img
								variants={brandTilt}
								src="/ingot.svg"
								alt=""
								width={38}
								height={38}
								className="pixel-art size-9"
							/>
							<span className="display-crisp text-4xl leading-none text-cream">Ingot</span>
						</MotionLink>

						<p className="max-w-md text-sm leading-relaxed text-sage">
							Manage Java, Horizon, and Bedrock setups, browse Modrinth &amp; CurseForge, host ten
							server cores with live maps, and control them from paired devices — all under one
							roof.
						</p>

						<div className="flex flex-wrap gap-2">
							{FOOTER_PLATFORM_BADGES.map((platform) => {
								return (
									<span
										key={platform}
										className="rounded-xs border border-forest-edge bg-forest-panel px-2.5 py-1 font-pixel text-[10px] text-cream-soft"
									>
										{platform}
									</span>
								)
							})}
						</div>

						<div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap">
							<div className="flex items-center gap-2.5 rounded-sm border border-forest-edge bg-forest-panel/70 px-3 py-2">
								<img
									src="/responsive/spot-anvil-144.webp"
									alt=""
									width={36}
									height={36}
									loading="lazy"
									decoding="async"
									className="size-9 shrink-0 rounded-xs mask-[radial-gradient(closest-side,black_58%,transparent_100%)] object-cover mix-blend-lighten"
								/>
								<div className="leading-tight">
									<p className="font-pixel text-[10px] whitespace-nowrap text-amber uppercase">
										Client + Mods
									</p>
									<p className="font-mono text-[11px] whitespace-nowrap text-sage">
										Java · Horizon · Bedrock
									</p>
								</div>
							</div>

							<div className="flex items-center gap-2.5 rounded-sm border border-forest-edge bg-forest-panel/70 px-3 py-2">
								<img
									src="/responsive/spot-beacon-144.webp"
									alt=""
									width={36}
									height={36}
									loading="lazy"
									decoding="async"
									className="size-9 shrink-0 rounded-xs mask-[radial-gradient(closest-side,black_58%,transparent_100%)] object-cover mix-blend-lighten"
								/>
								<div className="leading-tight">
									<p className="font-pixel text-[10px] whitespace-nowrap text-emerald-glow uppercase">
										Host + Remote
									</p>
									<p className="font-mono text-[11px] whitespace-nowrap text-sage">
										10 cores · QR pairing
									</p>
								</div>
							</div>
						</div>
					</div>

					<div className="grid grid-cols-2 gap-8 sm:col-span-2 sm:grid-cols-3 lg:col-span-7 lg:pl-10">
						<FooterLinksGrid />
					</div>
				</div>

				<div className="border-t border-forest-edge/70">
					<div className="mx-auto flex w-full max-w-400 flex-col gap-2.5 px-5 py-6 text-xs text-sage sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:gap-6 lg:px-14 xl:px-20">
						<div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[11px] text-cream-soft">
							<span>Copyright © 2026 0deans</span>
							<span aria-hidden="true" className="text-forest-edge-hi">
								·
							</span>
							<span className="text-sage sm:text-cream-soft">
								<span className="hidden sm:inline">Released under </span>GPL-3.0
							</span>
						</div>
						<p className="text-[11px] leading-relaxed text-sage/90 lg:text-right">
							Independent open-source software. Not affiliated with or approved by Mojang or
							Microsoft.
						</p>
					</div>
				</div>
			</div>
		</footer>
	)
}

export default SiteFooter
