import { Popover } from "@base-ui/react/popover"
import { ChevronDown } from "lucide-react"
import { AnimatePresence } from "motion/react"
import { lazy, Suspense, useState } from "react"
import type { InstallerBuild } from "@/features/downloads/types"
import { cn } from "@/shared/lib/utils"

const DownloadFormatsContent = lazy(() => {
	return import("@/features/downloads/components/DownloadFormatsContent")
})

export interface DownloadFormatsPopoverProps {
	formats: readonly InstallerBuild[]
	releaseTag: string
}

const DownloadFormatsPopover = ({ formats, releaseTag }: DownloadFormatsPopoverProps) => {
	const [open, setOpen] = useState(false)

	if (!formats.length) {
		return null
	}

	return (
		<Popover.Root open={open} onOpenChange={setOpen}>
			<Popover.Trigger
				className={cn(
					"group inline-flex h-8 shrink-0 cursor-pointer items-center gap-1 rounded-xs px-0.5 font-pixel text-[10px] text-cream-soft transition-colors outline-none hover:text-amber focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber sm:h-6 sm:px-1.5 sm:text-[11px]",
				)}
			>
				<span>Other formats ({formats.length})</span>
				<ChevronDown
					className="size-3 transition-transform duration-180 group-data-popup-open:rotate-180"
					aria-hidden="true"
				/>
			</Popover.Trigger>
			<AnimatePresence>
				{open && (
					<Suspense fallback={null}>
						<DownloadFormatsContent formats={formats} releaseTag={releaseTag} />
					</Suspense>
				)}
			</AnimatePresence>
		</Popover.Root>
	)
}

export default DownloadFormatsPopover
