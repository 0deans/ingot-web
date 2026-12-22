import type { ErrorComponentProps } from "@tanstack/react-router"
import Button from "@/shared/ui/button"

const RootErrorFallback = ({ error, reset }: ErrorComponentProps) => {
	const message =
		error instanceof Error ? error.message : "An unexpected error interrupted this view."

	return (
		<div className="mx-auto flex min-h-[70dvh] w-full max-w-2xl flex-col items-start justify-center gap-5 px-6 py-20">
			<span className="font-pixel text-xs tracking-[0.14em] text-copper uppercase">
				Render Error
			</span>
			<h1 className="display-crisp text-4xl leading-none text-cream sm:text-5xl">
				Something broke in the forge.
			</h1>
			<p className="font-mono text-sm text-sage">{message}</p>
			<Button variant="ingot" onClick={reset}>
				Try again
			</Button>
		</div>
	)
}

export default RootErrorFallback
