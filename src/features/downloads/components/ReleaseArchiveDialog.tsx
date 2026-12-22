import { AnimatePresence } from "motion/react"
import { lazy, Suspense, useState, type ReactNode } from "react"
import type { Platform } from "@/features/downloads/releases"
import { cn } from "@/shared/lib/utils"
import { DialogPortal, DialogRoot, DialogTrigger } from "@/shared/ui/dialog"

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
		<DialogRoot open={open} onOpenChange={setOpen}>
			<DialogTrigger
				onPointerEnter={() => {
					void loadReleaseArchiveContent()
				}}
				onFocus={() => {
					void loadReleaseArchiveContent()
				}}
				className={cn("cursor-pointer", triggerClassName)}
			>
				{trigger}
			</DialogTrigger>
			<AnimatePresence>
				{open && (
					<DialogPortal keepMounted>
						<Suspense fallback={null}>
							<ReleaseArchiveContent initialPlatform={initialPlatform} />
						</Suspense>
					</DialogPortal>
				)}
			</AnimatePresence>
		</DialogRoot>
	)
}

export default ReleaseArchiveDialog
