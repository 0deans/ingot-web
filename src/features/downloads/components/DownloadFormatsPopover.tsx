import { ChevronDown, Download } from "lucide-react"
import { AnimatePresence, m, useReducedMotion } from "motion/react"
import { useState } from "react"
import type { InstallerBuild } from "@/features/downloads/types"
import { forgeEase } from "@/features/shell/components/SiteMotion"
import { cn } from "@/shared/lib/utils"
import {
	PopoverPopup,
	PopoverPortal,
	PopoverPositioner,
	PopoverRoot,
	PopoverTrigger,
} from "@/shared/ui/popover"

interface DownloadFormatsPopoverProps {
	formats: readonly InstallerBuild[]
	releaseTag: string
}

const DownloadFormatsPopover = ({ formats, releaseTag }: DownloadFormatsPopoverProps) => {
	const [open, setOpen] = useState(false)

	const reduced = useReducedMotion()

	if (!formats.length) {
		return null
	}

	const enterDuration = reduced ? 0 : 0.18
	const exitDuration = reduced ? 0 : 0.13

	return (
		<PopoverRoot open={open} onOpenChange={setOpen}>
			<PopoverTrigger
				className={cn(
					"group inline-flex h-8 shrink-0 cursor-pointer items-center gap-1 rounded-xs px-0.5 font-pixel text-[10px] text-cream-soft transition-colors outline-none hover:text-amber focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber sm:h-6 sm:px-1.5 sm:text-[11px]",
				)}
			>
				<span>Other formats ({formats.length})</span>
				<ChevronDown
					className="size-3 transition-transform duration-180 group-data-popup-open:rotate-180"
					aria-hidden="true"
				/>
			</PopoverTrigger>
			<AnimatePresence>
				{open && (
					<PopoverPortal keepMounted>
						<PopoverPositioner sideOffset={8} align="end" collisionPadding={12}>
							<PopoverPopup
								render={
									<m.div
										initial={{ opacity: 0, scale: 0.96, y: -4 }}
										animate={{
											opacity: 1,
											scale: 1,
											y: 0,
											transition: { duration: enterDuration, ease: forgeEase },
										}}
										exit={{
											opacity: 0,
											scale: 0.96,
											y: -4,
											transition: { duration: exitDuration, ease: "easeIn" },
										}}
									/>
								}
								className="w-60 origin-(--transform-origin) overflow-hidden"
							>
								<p className="border-b border-forest-edge/80 px-3 py-2 font-pixel text-[10px] tracking-[0.12em] text-sage uppercase">
									{releaseTag} installers
								</p>
								<div className="flex flex-col p-1">
									{formats.map((format) => {
										return (
											<a
												key={format.file}
												href={format.href}
												download={format.file}
												title={format.file}
												className="flex items-center justify-between gap-2 rounded-[5px] px-2.5 py-2 font-pixel text-[11px] text-cream outline-none hover:bg-forest-raised hover:text-amber focus-visible:bg-forest-raised focus-visible:text-amber focus-visible:ring-1 focus-visible:ring-amber/60 focus-visible:ring-inset"
											>
												<span className="inline-flex items-center gap-2">
													<Download className="size-3.5 text-amber" aria-hidden="true" />
													{format.label}
												</span>
												<span className="text-[10px] text-sage">{format.arch}</span>
											</a>
										)
									})}
								</div>
							</PopoverPopup>
						</PopoverPositioner>
					</PopoverPortal>
				)}
			</AnimatePresence>
		</PopoverRoot>
	)
}

export default DownloadFormatsPopover
