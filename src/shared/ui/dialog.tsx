import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
import { cn } from "@/shared/lib/utils"

const DialogRoot = DialogPrimitive.Root
const DialogTrigger = DialogPrimitive.Trigger
const DialogPortal = DialogPrimitive.Portal
const DialogClose = DialogPrimitive.Close
const DialogTitle = DialogPrimitive.Title
const DialogDescription = DialogPrimitive.Description

const DialogBackdrop = ({ className, ...props }: DialogPrimitive.Backdrop.Props) => {
	return (
		<DialogPrimitive.Backdrop
			data-slot="dialog-backdrop"
			className={cn("viewer-backdrop-active fixed inset-0 z-40", className)}
			{...props}
		/>
	)
}

const DialogPopup = ({ className, ...props }: DialogPrimitive.Popup.Props) => {
	return (
		<DialogPrimitive.Popup
			data-slot="dialog-popup"
			className={cn("fixed z-50 outline-none", className)}
			{...props}
		/>
	)
}

export {
	DialogRoot,
	DialogTrigger,
	DialogPortal,
	DialogBackdrop,
	DialogPopup,
	DialogTitle,
	DialogDescription,
	DialogClose,
}
