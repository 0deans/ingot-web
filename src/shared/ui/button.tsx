import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/shared/lib/utils"

export const buttonVariants = cva(
	"inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 font-pixel text-xs tracking-wide whitespace-nowrap transition-colors outline-none select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
	{
		variants: {
			variant: {
				ingot:
					"ingot-bevel rounded-md bg-ingot text-forest-void hover:bg-amber active:translate-y-0.5 active:shadow-[inset_0_2px_0_rgba(255,224,158,0.55),0_1px_0_var(--color-ingot-deep)]",
				frame:
					"rounded-sm border border-forest-edge-hi bg-forest-panel/90 text-cream hover:border-amber/70 hover:bg-forest-raised hover:text-amber",
				subtle:
					"rounded-sm border border-forest-edge bg-forest-raised/80 text-cream-soft hover:border-moss/70 hover:bg-forest-chip hover:text-cream",
				ghost: "rounded-sm text-cream-soft hover:bg-forest-raised/80 hover:text-amber",
				emerald:
					"rounded-sm border border-emerald-glow/40 bg-emerald-glow/12 text-emerald-glow hover:border-emerald-glow/75 hover:bg-emerald-glow/20",
			},
			size: {
				sm: "h-8 px-3 text-[11px]",
				default: "h-10 px-4 text-xs",
				lg: "h-12 px-5 text-[13px]",
				icon: "size-9",
			},
		},
		defaultVariants: {
			variant: "frame",
			size: "default",
		},
	},
)

export type ButtonProps = ButtonPrimitive.Props & VariantProps<typeof buttonVariants>

const Button = ({ className, variant, size, ...props }: ButtonProps) => {
	return (
		<ButtonPrimitive
			data-slot="button"
			className={cn(buttonVariants({ variant, size }), className)}
			{...props}
		/>
	)
}

export default Button
