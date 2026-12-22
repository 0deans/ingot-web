import { ScrollArea as ScrollAreaPrimitive } from "@base-ui/react/scroll-area"
import { cn } from "@/shared/lib/utils"

const ScrollAreaRoot = ({ className, ...props }: ScrollAreaPrimitive.Root.Props) => {
	return (
		<ScrollAreaPrimitive.Root
			data-slot="scroll-area"
			className={cn("relative overflow-hidden", className)}
			{...props}
		/>
	)
}

const ScrollAreaViewport = ({ className, ...props }: ScrollAreaPrimitive.Viewport.Props) => {
	return (
		<ScrollAreaPrimitive.Viewport
			data-slot="scroll-area-viewport"
			className={cn(
				"size-full scrollbar-none overscroll-contain outline-none [&::-webkit-scrollbar]:hidden",
				className,
			)}
			{...props}
		/>
	)
}

const ScrollAreaContent = ({ className, ...props }: ScrollAreaPrimitive.Content.Props) => {
	return (
		<ScrollAreaPrimitive.Content
			data-slot="scroll-area-content"
			className={cn("min-w-full", className)}
			{...props}
		/>
	)
}

const ScrollAreaScrollbar = ({
	className,
	orientation = "vertical",
	...props
}: ScrollAreaPrimitive.Scrollbar.Props) => {
	return (
		<ScrollAreaPrimitive.Scrollbar
			data-slot="scroll-area-scrollbar"
			orientation={orientation}
			className={cn(
				"pointer-events-auto my-1.5 mr-1 hidden touch-none justify-center rounded-full opacity-75 transition-opacity select-none hover:opacity-100 data-hovering:opacity-100 data-scrolling:opacity-100",
				orientation === "vertical"
					? "w-1.5 data-has-overflow-y:flex"
					: "h-1.5 data-has-overflow-x:flex",
				className,
			)}
			{...props}
		/>
	)
}

const ScrollAreaThumb = ({ className, ...props }: ScrollAreaPrimitive.Thumb.Props) => {
	return (
		<ScrollAreaPrimitive.Thumb
			data-slot="scroll-area-thumb"
			className={cn(
				"w-full flex-1 rounded-full bg-forest-edge-hi transition-colors hover:bg-amber data-dragging:bg-amber",
				className,
			)}
			{...props}
		/>
	)
}

export {
	ScrollAreaRoot,
	ScrollAreaViewport,
	ScrollAreaContent,
	ScrollAreaScrollbar,
	ScrollAreaThumb,
}
