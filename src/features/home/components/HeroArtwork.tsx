import ForgeAtmosphere from "@/features/home/components/ForgeAtmosphere"
import { BLANK_PIXEL } from "@/shared/lib/blankPixel"

const HeroArtwork = () => {
	return (
		<div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
			<div className="relative hidden size-full lg:block">
				<div className="flex size-full items-center justify-start">
					<div className="relative aspect-1344/756 min-h-full min-w-full shrink-0">
						<picture className="block size-full">
							<source
								media="(min-width: 1024px)"
								srcSet="/art/hero-forge-640.webp 640w, /art/hero-forge-960.webp 960w, /art/hero-forge-1344.webp 1344w"
								sizes="100vw"
							/>
							<img
								src={BLANK_PIXEL}
								alt=""
								width={1344}
								height={756}
								fetchPriority="high"
								decoding="sync"
								className="block size-full"
							/>
						</picture>
						<ForgeAtmosphere />
					</div>
				</div>

				<div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(16,24,19,0.08)_0%,transparent_26%,rgba(16,24,19,0.44)_50%,rgba(16,24,19,0.58)_76%,rgba(16,24,19,0.68)_100%)]" />
				<div className="absolute inset-0 bg-[radial-gradient(ellipse_48%_56%_at_72%_48%,rgba(12,19,14,0.46)_0%,transparent_100%)]" />
				<div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(16,24,19,0.56)_0%,transparent_16%,transparent_74%,rgba(16,24,19,0.72)_90%,#101813_100%)]" />
				<div className="dither-grid absolute inset-x-0 bottom-0 h-24 mask-[linear-gradient(to_top,black,transparent)] opacity-22" />
			</div>
		</div>
	)
}

export default HeroArtwork
