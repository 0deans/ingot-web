import { Outlet } from "@tanstack/react-router"
import { m, useScroll } from "motion/react"
import { ReleasesProvider } from "@/features/downloads/components/ReleasesProvider"
import SiteFooter from "@/features/shell/components/SiteFooter"
import SiteMotion from "@/features/shell/components/SiteMotion"
import useSmoothAnchorScroll from "@/features/shell/hooks/useSmoothAnchorScroll"

const SiteShell = () => {
	const { scrollYProgress } = useScroll()

	useSmoothAnchorScroll()

	return (
		<SiteMotion>
			<ReleasesProvider>
				<div id="top" className="min-h-dvh bg-forest-ink text-cream">
					<m.div
						aria-hidden="true"
						style={{ scaleX: scrollYProgress }}
						className="pointer-events-none fixed inset-x-0 top-0 z-30 h-0.75 origin-left bg-ingot"
					/>
					<main>
						<Outlet />
					</main>
					<SiteFooter />
				</div>
			</ReleasesProvider>
		</SiteMotion>
	)
}

export default SiteShell
