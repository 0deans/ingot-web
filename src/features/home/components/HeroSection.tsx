import { ArrowDown } from "lucide-react"
import ForgePortraitAtmosphere from "@/features/home/components/ForgePortraitAtmosphere"
import HeroArtwork from "@/features/home/components/HeroArtwork"
import PlatformDownloadBox from "@/features/home/components/PlatformDownloadBox"
import SiteHeader from "@/features/shell/components/SiteHeader"
import { BLANK_PIXEL } from "@/shared/lib/blankPixel"

const HeroSection = () => {
	return (
		<section className="relative isolate flex flex-col overflow-hidden bg-forest-ink lg:min-h-dvh">
			<HeroArtwork />
			<SiteHeader />

			<div aria-hidden="true" className="relative w-full overflow-hidden lg:hidden">
				<div className="relative flex aspect-[4/4.3] w-full items-center justify-center overflow-hidden sm:aspect-4/3">
					<div className="relative aspect-864/1152 min-h-full min-w-full shrink-0">
						<picture className="block size-full">
							<source
								media="(width < 640px)"
								type="image/avif"
								srcSet="/responsive/hero-forge-portrait-640.avif"
							/>
							<source media="(width < 640px)" srcSet="/art/hero-forge-portrait-640.webp" />
							<source media="(width < 1024px)" srcSet="/art/hero-forge-portrait-864.webp" />
							<img
								src={BLANK_PIXEL}
								alt=""
								width={864}
								height={1152}
								fetchPriority="high"
								decoding="sync"
								className="block size-full"
							/>
						</picture>
						<ForgePortraitAtmosphere />
					</div>
					<div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(16,24,19,0.72)_0%,rgba(16,24,19,0.28)_22%,transparent_44%,rgba(16,24,19,0.12)_76%,#101813_100%)]" />
				</div>
			</div>

			<div className="relative z-10 mx-auto grid w-full max-w-440 flex-1 grid-cols-1 items-center gap-8 px-5 pt-2 pb-14 sm:px-8 sm:pt-4 lg:grid-cols-12 lg:gap-10 lg:px-14 lg:py-12 xl:px-20">
				<div className="hidden lg:col-span-6 lg:block" aria-hidden="true" />

				<div className="flex flex-col gap-5 lg:col-span-6 lg:max-w-2xl lg:justify-self-center xl:max-w-170">
					<h1 className="display-crisp text-[50px] leading-[0.9] text-balance text-cream [text-shadow:0_4px_20px_rgba(0,0,0,0.65)] sm:text-[66px] lg:text-[78px] 2xl:text-[88px]">
						The Minecraft launcher built for play &amp; hosting.
					</h1>

					<p className="max-w-xl text-base leading-relaxed text-cream-soft sm:text-lg xl:text-[19px]">
						Launch{" "}
						<span className="border-b-2 border-amber pb-0.5 text-amber">
							Java, Horizon, and Bedrock
						</span>{" "}
						instances, install from Modrinth &amp; CurseForge, and host ten server cores with live
						maps and remote control.
					</p>

					<PlatformDownloadBox />
				</div>
			</div>

			<div className="relative z-10 hidden justify-center pb-7 lg:flex">
				<a
					href="#preview"
					aria-label="Scroll to app preview"
					className="group inline-flex flex-col items-center gap-1.5 font-pixel text-[10px] tracking-[0.16em] text-sage/80 uppercase transition-colors hover:text-amber"
				>
					<span>Scroll to explore</span>
					<ArrowDown
						className="size-3.5 text-amber/80 transition-transform duration-200 group-hover:translate-y-0.5"
						aria-hidden="true"
					/>
				</a>
			</div>
		</section>
	)
}

export default HeroSection
