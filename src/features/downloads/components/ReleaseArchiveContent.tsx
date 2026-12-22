import { Download, Search, X } from "lucide-react"
import { m, useReducedMotion } from "motion/react"
import { useEffect, useRef, useState } from "react"
import { useReleases } from "@/features/downloads/components/ReleasesProvider"
import {
	formatReleaseDate,
	getInstallersForPlatform,
	isPlatform,
	platforms,
	type Platform,
} from "@/features/downloads/releases"
import ActiveIndicator from "@/features/shell/components/ActiveIndicator"
import { forgeEase } from "@/features/shell/components/SiteMotion"
import { cn } from "@/shared/lib/utils"
import { buttonVariants } from "@/shared/ui/button"
import {
	DialogBackdrop,
	DialogClose,
	DialogDescription,
	DialogPopup,
	DialogTitle,
} from "@/shared/ui/dialog"
import {
	ScrollAreaContent,
	ScrollAreaRoot,
	ScrollAreaScrollbar,
	ScrollAreaThumb,
	ScrollAreaViewport,
} from "@/shared/ui/scroll-area"
import { TabsList, TabsRoot, TabsTab } from "@/shared/ui/tabs"

interface ReleaseArchiveContentProps {
	initialPlatform: Platform
}

const ReleaseArchiveContent = ({ initialPlatform }: ReleaseArchiveContentProps) => {
	const { latestRelease, previousReleases } = useReleases()

	const popupRef = useRef<HTMLDivElement>(null)

	const [platform, setPlatform] = useState<Platform>(initialPlatform)
	const [query, setQuery] = useState("")

	const reduced = useReducedMotion()

	// Base UI can run initialFocus before a Suspense-wrapped dialog chunk finishes mounting.
	useEffect(() => {
		const popup = popupRef.current
		if (popup && !popup.contains(document.activeElement)) {
			popup.focus({ preventScroll: true })
		}
	}, [])

	const handlePlatformChange = (value: string | number | null) => {
		if (isPlatform(value)) {
			setPlatform(value)
		}
	}

	const allReleases = [latestRelease, ...previousReleases]
	const normalizedQuery = query.trim().toLowerCase()
	const filteredReleases = allReleases.filter((release) => {
		if (!normalizedQuery) {
			return true
		}
		return release.tag.toLowerCase().includes(normalizedQuery)
	})

	const enterDuration = reduced ? 0 : 0.24
	const exitDuration = reduced ? 0 : 0.16

	return (
		<>
			<DialogBackdrop
				render={
					<m.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1, transition: { duration: enterDuration, ease: "easeOut" } }}
						exit={{ opacity: 0, transition: { duration: exitDuration, ease: "easeIn" } }}
					/>
				}
			/>
			<DialogPopup
				ref={popupRef}
				tabIndex={-1}
				initialFocus={popupRef}
				finalFocus={(closeType) => {
					return closeType === "keyboard"
				}}
				render={
					<m.div
						initial={{ opacity: 0, scale: 0.96, y: 12 }}
						animate={{
							opacity: 1,
							scale: 1,
							y: 0,
							transition: { duration: enterDuration, ease: forgeEase },
						}}
						exit={{
							opacity: 0,
							scale: 0.97,
							y: 8,
							transition: { duration: exitDuration, ease: "easeIn" },
						}}
					/>
				}
				className="pixel-shadow top-1/2 left-1/2 flex max-h-[85dvh] w-[min(92vw,760px)] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-sm border border-forest-edge-hi bg-forest-panel text-cream"
			>
				<div className="flex shrink-0 items-start justify-between gap-4 border-b border-forest-edge px-5 py-4 sm:px-6">
					<div className="space-y-1">
						<DialogTitle className="display-crisp text-3xl leading-none text-cream">
							Release archive
						</DialogTitle>
						<DialogDescription className="text-sm text-sage">
							Published GitHub builds for Windows, macOS, Linux, and Android.
						</DialogDescription>
					</div>
					<DialogClose
						aria-label="Close release archive"
						className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "shrink-0")}
					>
						<X className="size-4" aria-hidden="true" />
					</DialogClose>
				</div>

				<div className="relative z-10 flex shrink-0 flex-col gap-3 bg-forest-panel px-5 pt-3.5 pb-2.5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
					<TabsRoot value={platform} onValueChange={handlePlatformChange}>
						<TabsList aria-label="Filter releases by platform">
							{platforms.map((name) => {
								return (
									<TabsTab key={name} value={name} className="px-2.5 py-1.5 text-[11px] sm:px-3">
										{name}
									</TabsTab>
								)
							})}
							<ActiveIndicator />
						</TabsList>
					</TabsRoot>

					<div className="relative flex-1 sm:max-w-56">
						<Search
							className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-sage"
							aria-hidden="true"
						/>
						<input
							type="search"
							aria-label="Find a version"
							placeholder="Find version, e.g. 0.5.12"
							value={query}
							onChange={(event) => {
								setQuery(event.currentTarget.value)
							}}
							className="h-9 w-full rounded-sm border border-forest-edge bg-forest-void/90 pr-3 pl-8 font-mono text-xs text-cream placeholder:text-sage/70 focus:border-amber focus:outline-none"
						/>
					</div>
				</div>

				<div className="relative flex h-[min(56dvh,420px)] min-h-0 shrink flex-col bg-forest-panel">
					{/* Overlap past ScrollAreaRoot's clip edges so fractional DPR never exposes a 1px scrolled-content seam. */}
					<div
						aria-hidden="true"
						className="pointer-events-none absolute inset-x-0 -top-2 z-20 h-12 bg-[linear-gradient(to_bottom,#16211a_0%,#16211a_28%,rgba(22,33,26,0.72)_56%,rgba(22,33,26,0)_100%)]"
					/>
					<ScrollAreaRoot className="h-full min-h-0 flex-1 bg-forest-panel">
						<ScrollAreaViewport>
							<ScrollAreaContent className="flex min-h-full flex-col px-5 pt-6 pb-12 sm:px-6">
								{!filteredReleases.length && (
									<p
										role="status"
										className="flex flex-1 items-center justify-center py-10 text-center font-pixel text-xs text-sage"
									>
										No versions match &ldquo;{query.trim()}&rdquo;.
									</p>
								)}
								{filteredReleases.length > 0 && (
									<ul className="divide-y divide-forest-edge/80">
										{filteredReleases.map((release) => {
											const builds = getInstallersForPlatform(release, platform)
											const isLatest = release.tag === latestRelease.tag
											return (
												<li
													key={release.tag}
													className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
												>
													<div className="flex items-center gap-3">
														<span className="font-mono text-sm font-semibold text-cream">
															{release.tag}
														</span>
														{isLatest && (
															<span className="rounded-xs border border-emerald-glow/40 bg-emerald-glow/12 px-1.5 py-0.5 font-pixel text-[10px] text-emerald-glow uppercase">
																Latest
															</span>
														)}
														<time dateTime={release.date} className="font-mono text-xs text-sage">
															{formatReleaseDate(release)}
														</time>
													</div>
													<div className="flex flex-wrap items-center gap-2">
														{!builds.length && (
															<span className="font-pixel text-[11px] text-sage/80">
																No {platform} build
															</span>
														)}
														{builds.map((build) => {
															return (
																<a
																	key={build.file}
																	href={build.href}
																	download={build.file}
																	title={build.file}
																	aria-label={
																		"Download " + release.tag + " " + platform + " " + build.label
																	}
																	className="inline-flex items-center gap-1.5 rounded-sm border border-forest-edge-hi bg-forest-raised px-2.5 py-1.5 font-pixel text-[11px] text-cream-soft hover:border-amber/70 hover:text-amber"
																>
																	<Download className="size-3.5 text-amber" aria-hidden="true" />
																	{build.label}
																</a>
															)
														})}
													</div>
												</li>
											)
										})}
									</ul>
								)}
							</ScrollAreaContent>
						</ScrollAreaViewport>
						<ScrollAreaScrollbar keepMounted orientation="vertical" className="z-30">
							<ScrollAreaThumb />
						</ScrollAreaScrollbar>
					</ScrollAreaRoot>
					<div
						aria-hidden="true"
						className="pointer-events-none absolute inset-x-0 -bottom-2 z-20 h-14 bg-[linear-gradient(to_top,#16211a_0%,#16211a_28%,rgba(22,33,26,0.72)_56%,rgba(22,33,26,0)_100%)]"
					/>
				</div>
				<div aria-hidden="true" className="relative z-20 h-2 shrink-0 bg-forest-panel" />
			</DialogPopup>
		</>
	)
}

export default ReleaseArchiveContent
