import { Download } from "lucide-react"
import { m, useReducedMotion } from "motion/react"
import { lazy } from "react"
import ReleaseArchiveDialog from "@/features/downloads/components/ReleaseArchiveDialog"
import { useReleases } from "@/features/downloads/components/ReleasesProvider"
import { useDetectedPlatform } from "@/features/downloads/hooks/useDetectedPlatform"
import { formatReleaseDate, getInstallersForPlatform } from "@/features/downloads/releases"
import { forgeEase } from "@/features/shell/components/SiteMotion"
import DeferredBackdrop from "@/shared/components/DeferredBackdrop"

const FooterBackdrop = lazy(() => {
	return import("@/features/shell/components/FooterBackdrop")
})

const FooterIllustration = () => {
	const { latestRelease } = useReleases()
	const detectedPlatform = useDetectedPlatform()

	const reduced = useReducedMotion()

	const [primaryBuild] = getInstallersForPlatform(latestRelease, detectedPlatform)
	const primaryHref = primaryBuild?.href ?? "https://github.com/0deans/ingot/releases/latest"
	const reveal = reduced ? false : { opacity: 0, y: 12 }
	const duration = reduced ? 0 : 0.38

	return (
		<div className="relative isolate flex min-h-145 w-full flex-col items-center justify-start overflow-clip pt-12 pb-64 sm:min-h-170 sm:pt-16 sm:pb-80 lg:min-h-dvh lg:pt-20 lg:pb-[38vh]">
			<DeferredBackdrop className="-z-20">
				<FooterBackdrop />
			</DeferredBackdrop>

			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,#101813_0%,rgba(16,24,19,0.52)_18%,rgba(16,24,19,0.06)_48%,transparent_88%,rgba(11,17,13,0.72)_96%,#0b110d_100%)]"
			/>
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_50%_38%_at_50%_20%,rgba(12,19,14,0.46)_0%,transparent_100%)]"
			/>

			<div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center px-5 text-center">
				<m.p
					initial={reveal}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, amount: "some" }}
					transition={{ duration, ease: forgeEase }}
					className="inline-flex items-center gap-2 rounded-xs border border-forest-edge-hi bg-forest-void/80 px-3 py-1 font-pixel text-[10px] tracking-[0.1em] whitespace-nowrap text-amber uppercase backdrop-blur-xs sm:text-[11px] sm:tracking-[0.12em]"
				>
					<img
						src="/ingot.svg"
						alt=""
						width={14}
						height={14}
						className="pixel-art size-3.5 shrink-0"
					/>
					<span>
						{latestRelease.tag} · {formatReleaseDate(latestRelease)}
					</span>
				</m.p>

				<m.h2
					initial={reveal}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, amount: "some" }}
					transition={{ duration, delay: reduced ? 0 : 0.06, ease: forgeEase }}
					className="display-crisp mt-4 text-5xl leading-[0.94] text-balance text-cream drop-shadow-[0_4px_20px_rgba(0,0,0,0.75)] sm:text-6xl lg:text-7xl"
				>
					Light your forge tonight.
				</m.h2>

				<m.p
					initial={reveal}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, amount: "some" }}
					transition={{ duration, delay: reduced ? 0 : 0.12, ease: forgeEase }}
					className="mt-3.5 max-w-lg text-sm leading-relaxed text-cream-soft drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] sm:text-base"
				>
					Free, open-source launcher and server host crafted in Rust, Tauri, and React for desktop
					and Android.
				</m.p>

				<m.div
					initial={reveal}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, amount: "some" }}
					transition={{ duration, delay: reduced ? 0 : 0.18, ease: forgeEase }}
					className="mt-7 flex flex-wrap items-center justify-center gap-3"
				>
					<a
						href={primaryHref}
						download={primaryBuild?.file}
						title={primaryBuild?.file}
						aria-label={"Download " + latestRelease.tag + " for " + detectedPlatform}
						className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-ingot px-5 font-pixel text-xs tracking-wide whitespace-nowrap text-forest-void shadow-[inset_0_1px_0_rgba(255,224,158,0.5),0_10px_28px_-10px_rgba(0,0,0,0.8)] transition-colors outline-none hover:bg-amber focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber"
					>
						<Download className="size-3.5" aria-hidden="true" />
						<span>Download {latestRelease.tag}</span>
					</a>

					<ReleaseArchiveDialog
						initialPlatform={detectedPlatform}
						triggerClassName="rounded-md"
						trigger={
							<span className="inline-flex h-11 items-center justify-center rounded-md border border-forest-edge-hi bg-forest-panel px-5 font-pixel text-xs tracking-wide whitespace-nowrap text-cream shadow-[0_10px_28px_-10px_rgba(0,0,0,0.8)] transition-colors hover:border-amber/70 hover:bg-forest-raised hover:text-amber">
								Browse all builds
							</span>
						}
					/>
				</m.div>
			</div>
		</div>
	)
}

export default FooterIllustration
