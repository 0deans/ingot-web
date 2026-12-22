import { Link } from "@tanstack/react-router"
import { ArrowLeft } from "lucide-react"
import { cn } from "@/shared/lib/utils"
import { buttonVariants } from "@/shared/ui/button"

const NotFoundView = () => {
	return (
		<>
			<title>Page not found – Ingot</title>
			<meta name="robots" content="noindex, nofollow" />
			<div className="mx-auto flex min-h-[70dvh] w-full max-w-2xl flex-col items-start justify-center gap-5 px-6 py-20">
				<span className="font-pixel text-xs tracking-[0.14em] text-amber uppercase">404</span>
				<h1 className="display-crisp text-5xl leading-none text-cream sm:text-6xl">
					That page isn&apos;t here.
				</h1>
				<p className="text-base text-sage">
					Ingot&apos;s site lives on a single page. Head back to the forge to preview and download.
				</p>
				<Link to="/" className={cn(buttonVariants({ variant: "ingot" }))}>
					<ArrowLeft className="size-4" aria-hidden="true" />
					Back to Ingot
				</Link>
			</div>
		</>
	)
}

export default NotFoundView
