import { Expand } from "lucide-react"
import { m } from "motion/react"
import type { useScreenBlend } from "@/features/preview/hooks/useScreenBlend"
import { getPreviewSources } from "@/features/preview/previewImages"
import {
	VIEWER_SCREENS,
	type PreviewDevice,
	type PreviewScreen,
	type ScreenId,
} from "@/features/preview/screens"
import { forgeEase } from "@/features/shell/components/SiteMotion"
import { useBelowFoldReveal } from "@/shared/hooks/useBelowFoldReveal"
import { cn } from "@/shared/lib/utils"

interface PreviewDeviceFrameProps {
	blend: ReturnType<typeof useScreenBlend>
	visited: readonly ScreenId[]
	screen: PreviewScreen
	device: PreviewDevice
	onInspect: (device: PreviewDevice) => void
}

const DESKTOP_FRAME_VARIANTS = {
	hidden: { opacity: 0, y: 18, scale: 0.985 },
	visible: {
		opacity: 1,
		x: 0,
		y: 0,
		scale: 1,
		transition: { duration: 0.48, delay: 0.14, ease: forgeEase },
	},
}

const MOBILE_FRAME_VARIANTS = {
	hidden: { opacity: 0, x: 18, y: 20, scale: 0.96 },
	visible: {
		opacity: 1,
		x: 0,
		y: 0,
		scale: 1,
		transition: { duration: 0.48, delay: 0.28, ease: forgeEase },
	},
}

const PreviewDeviceFrame = ({
	blend,
	visited,
	screen,
	device,
	onInspect,
}: PreviewDeviceFrameProps) => {
	const reveal = useBelowFoldReveal<HTMLButtonElement>()

	const isMobile = device === "Android"
	const sizes = isMobile
		? "(min-width: 1024px) 120px, calc(21vw - 21px)"
		: "(min-width: 1024px) 530px, calc(86vw - 44px)"
	const frameVariants = isMobile ? MOBILE_FRAME_VARIANTS : DESKTOP_FRAME_VARIANTS

	return (
		<m.button
			ref={reveal.ref}
			type="button"
			onClick={() => {
				onInspect(device)
			}}
			aria-label={"Enlarge " + screen.title + " on " + device}
			variants={frameVariants}
			initial={false}
			animate={reveal.animate}
			className={cn(
				"group relative row-1 block cursor-zoom-in border border-forest-edge-hi bg-forest-void text-left transition-[border-color,translate] duration-200 outline-none focus-visible:ring-2 focus-visible:ring-amber/65 focus-visible:ring-offset-2 focus-visible:ring-offset-forest-ink",
				isMobile
					? "col-start-80 col-end-[-1] translate-y-[6%] self-end rounded-2xl border-2 border-forest-edge-hi bg-[#121614] p-1 shadow-[0_24px_48px_rgba(0,0,0,0.68)] hover:border-amber/60 sm:rounded-3xl sm:p-1.5"
					: "col-start-1 col-end-87 rounded-md p-1 shadow-[0_28px_54px_-12px_rgba(0,0,0,0.72)] hover:border-amber/60",
			)}
		>
			<span
				className={cn(
					"isolate grid overflow-hidden bg-black",
					isMobile ? "rounded-xl sm:rounded-[18px]" : "rounded-sm",
				)}
			>
				{VIEWER_SCREENS.map(({ id, description }) => {
					if (!visited.includes(id)) {
						return null
					}
					const isActive = screen.id === id
					return (
						<m.img
							key={id}
							style={{ opacity: blend[id] }}
							{...getPreviewSources(id, device)}
							sizes={sizes}
							alt={isActive ? description : ""}
							aria-hidden={!isActive}
							loading="lazy"
							decoding="async"
							width={isMobile ? 390 : 1120}
							height={isMobile ? 844 : 680}
							className={cn(
								"col-start-1 row-start-1 block w-full mix-blend-plus-lighter",
								isMobile ? "aspect-390/844" : "aspect-1120/680",
							)}
						/>
					)
				})}
			</span>

			<span
				aria-hidden="true"
				className={cn(
					"pointer-events-none hidden items-center gap-1.5 rounded-sm border border-forest-edge-hi bg-forest-void/95 px-2.5 py-1.5 font-pixel text-[10px] text-amber opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100 sm:absolute sm:top-[calc(100%+10px)] sm:inline-flex",
					isMobile ? "right-1" : "left-1",
				)}
			>
				<Expand className="size-3.5" />
				Enlarge
			</span>
		</m.button>
	)
}

export default PreviewDeviceFrame
