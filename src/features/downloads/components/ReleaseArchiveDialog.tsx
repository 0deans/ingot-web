import { Dialog } from "@base-ui/react/dialog"
import { AnimatePresence } from "motion/react"
import { lazy, Suspense, useState, type ReactNode } from "react"
import type { Platform } from "@/features/downloads/releases"
import { cn } from "@/shared/lib/utils"

const loadReleaseArchiveContent = () => {
	return import("@/features/downloads/components/ReleaseArchiveContent")
}

const ReleaseArchiveContent = lazy(loadReleaseArchiveContent)

interface ReleaseArchiveDialogProps {
	initialPlatform?: Platform
	trigger: ReactNode
	triggerClassName?: string
}

const ReleaseArchiveDialog = ({
	initialPlatform = "Windows",
	trigger,
	triggerClassName,
}: ReleaseArchiveDialogProps) => {
	const [open, setOpen] = useState(false)

	return (
		<Dialog.Root open={open} onOpenChange={setOpen}>
			<Dialog.Trigger
				onPointerEnter={() => {
					void loadReleaseArchiveContent()
				}}
				onFocus={() => {
					void loadReleaseArchiveContent()
				}}
				className={cn("cursor-pointer", triggerClassName)}
			>
				{trigger}
			</Dialog.Trigger>
			<AnimatePresence>
				{open && (
					<Dialog.Portal keepMounted>
						<Suspense fallback={null}>
							<ReleaseArchiveContent initialPlatform={initialPlatform} />
						</Suspense>
					</Dialog.Portal>
				)}
			</AnimatePresence>
		</Dialog.Root>
	)
}

export default ReleaseArchiveDialog
