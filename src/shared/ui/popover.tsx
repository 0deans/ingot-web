import { Popover as PopoverPrimitive } from "@base-ui/react/popover"
import { cn } from "@/shared/lib/utils"

const PopoverRoot = PopoverPrimitive.Root
const PopoverTrigger = PopoverPrimitive.Trigger
const PopoverPortal = PopoverPrimitive.Portal

const PopoverPositioner = ({ className, ...props }: PopoverPrimitive.Positioner.Props) => {
	return (
		<PopoverPrimitive.Positioner
			data-slot="popover-positioner"
			className={cn("z-40 outline-none", className)}
			{...props}
		/>
	)
}

const PopoverPopup = ({ className, ...props }: PopoverPrimitive.Popup.Props) => {
	return (
		<PopoverPrimitive.Popup
			data-slot="popover-popup"
			className={cn(
				"pixel-shadow rounded-md border border-forest-edge-hi bg-forest-panel text-cream outline-none",
				className,
			)}
			{...props}
		/>
	)
}

export { PopoverRoot, PopoverTrigger, PopoverPortal, PopoverPositioner, PopoverPopup }
