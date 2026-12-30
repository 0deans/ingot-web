import ValleyAtmosphere from "@/features/shell/components/ValleyAtmosphere"
import ValleyPortraitAtmosphere from "@/features/shell/components/ValleyPortraitAtmosphere"
import { BLANK_PIXEL } from "@/shared/lib/blankPixel"

const FooterBackdrop = () => {
	return (
		<div className="sticky top-0 flex h-full w-full items-end justify-center overflow-hidden bg-[#0b120e] lg:h-dvh">
			<div className="relative aspect-864/1152 min-h-full min-w-full shrink-0 lg:hidden">
				<picture className="block size-full">
					<source media="(width < 640px)" srcSet="/art/footer-valley-portrait-640.webp" />
					<source media="(width < 1024px)" srcSet="/art/footer-valley-portrait-864.webp" />
					<img
						src={BLANK_PIXEL}
						alt=""
						width={864}
						height={1152}
						loading="lazy"
						decoding="async"
						className="block size-full"
					/>
				</picture>
				<ValleyPortraitAtmosphere />
			</div>

			<div className="relative hidden aspect-1344/756 min-h-full min-w-full shrink-0 lg:block">
				<picture className="block size-full">
					<source
						media="(min-width: 1024px)"
						srcSet="/art/footer-valley-640.webp 640w, /art/footer-valley-960.webp 960w, /art/footer-valley-1344.webp 1344w"
						sizes="100vw"
					/>
					<img
						src={BLANK_PIXEL}
						alt=""
						width={1344}
						height={756}
						loading="lazy"
						decoding="async"
						className="block size-full"
					/>
				</picture>
				<ValleyAtmosphere />
			</div>
		</div>
	)
}

export default FooterBackdrop
