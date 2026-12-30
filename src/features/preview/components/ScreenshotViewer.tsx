import {
	ChevronLeft,
	ChevronRight,
	Image as ImageIcon,
	Minus,
	Monitor,
	Plus,
	Smartphone,
	X,
	ZoomIn,
	ZoomOut,
} from "lucide-react"
import { AnimatePresence, m, useReducedMotion } from "motion/react"
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react"
import { useViewerZoom } from "@/features/preview/hooks/useViewerZoom"
import { VIEWER_SCREENS, type PreviewDevice, type PreviewScreen } from "@/features/preview/screens"
import ActiveIndicator from "@/features/shell/components/ActiveIndicator"
import { forgeEase } from "@/features/shell/components/SiteMotion"
import { cn } from "@/shared/lib/utils"
import { DialogBackdrop, DialogClose, DialogPopup, DialogTitle } from "@/shared/ui/dialog"

interface ScreenshotViewerProps {
	initialScreen: PreviewScreen
	initialDevice: PreviewDevice
}

const DEVICES: readonly PreviewDevice[] = ["Desktop", "Android"]

const ScreenshotViewer = ({ initialScreen, initialDevice }: ScreenshotViewerProps) => {
	const percentRef = useRef<HTMLSpanElement>(null)
	const popupRef = useRef<HTMLDivElement>(null)
	const activeThumbRef = useRef<HTMLButtonElement>(null)

	const [screen, setScreen] = useState<PreviewScreen>(initialScreen)
	const [device, setDevice] = useState<PreviewDevice>(initialDevice)
	const [loadedPath, setLoadedPath] = useState<string | null>(null)
	const [errorPath, setErrorPath] = useState<string | null>(null)

	const reduced = useReducedMotion()
	const suffix = device === "Android" ? "-mobile.webp" : ".webp"
	const path = "/" + screen.id + suffix
	const { stage, image, zoomed, scaleValue, transform, controls } = useViewerZoom(path)
	const index = VIEWER_SCREENS.indexOf(screen)
	const isImageLoaded = loadedPath === path
	const isImageError = errorPath === path
	const showSkeleton = !isImageLoaded && !isImageError

	const handleImageRef = useCallback(
		(node: HTMLImageElement | null) => {
			if (!node || !node.complete) {
				return
			}
			if (node.naturalWidth > 0) {
				setLoadedPath((prev) => {
					return prev === path ? prev : path
				})
				return
			}
			setErrorPath((prev) => {
				return prev === path ? prev : path
			})
		},
		[path],
	)

	const handleImageLoad = useCallback(() => {
		setLoadedPath(path)
		setErrorPath((prev) => {
			return prev === path ? null : prev
		})
	}, [path])

	const handleImageError = useCallback(() => {
		setErrorPath(path)
		setLoadedPath((prev) => {
			return prev === path ? null : prev
		})
	}, [path])

	// Base UI can run initialFocus before a Suspense-wrapped dialog chunk finishes mounting.
	useEffect(() => {
		const popup = popupRef.current
		if (popup && !popup.contains(document.activeElement)) {
			popup.focus({ preventScroll: true })
		}
	}, [])

	useEffect(() => {
		const updateLabel = (latest: number) => {
			if (percentRef.current) {
				percentRef.current.textContent = Math.round(latest * 100) + "%"
			}
		}
		updateLabel(scaleValue.get())
		return scaleValue.on("change", updateLabel)
	}, [scaleValue])

	useEffect(() => {
		const node = activeThumbRef.current
		if (node && typeof node.scrollIntoView === "function") {
			node.scrollIntoView({
				behavior: reduced ? "instant" : "smooth",
				inline: "center",
				block: "nearest",
			})
		}
	}, [screen, reduced])

	const select = (next: PreviewScreen) => {
		controls.reset()
		setScreen(next)
	}

	const move = (delta: number) => {
		const next = VIEWER_SCREENS[(index + delta + VIEWER_SCREENS.length) % VIEWER_SCREENS.length]
		select(next)
	}

	const handleKey = (event: KeyboardEvent) => {
		controls.keyDown(event)
		if (zoomed || event.defaultPrevented) {
			return
		}
		if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
			event.preventDefault()
			move(event.key === "ArrowRight" ? 1 : -1)
		}
	}

	const ZoomIcon = zoomed ? ZoomOut : ZoomIn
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
						initial={{ opacity: 0, scale: 0.97 }}
						animate={{
							opacity: 1,
							scale: 1,
							transition: { duration: enterDuration, ease: forgeEase },
						}}
						exit={{
							opacity: 0,
							scale: 0.98,
							transition: { duration: exitDuration, ease: "easeIn" },
						}}
					/>
				}
				onKeyDown={handleKey}
				className="inset-0 h-dvh w-screen overflow-clip text-cream"
			>
				<div
					ref={stage}
					data-zoomed={zoomed}
					data-device={device}
					className={cn(
						"viewer-stage @container-size absolute inset-0 grid touch-none place-items-center overflow-clip overscroll-contain select-none",
						zoomed && "cursor-grab active:cursor-grabbing",
					)}
				>
					<button
						type="button"
						ref={image}
						onClick={controls.click}
						onPointerUp={controls.touchEnd}
						aria-label={zoomed ? "Fit to screen" : "Inspect image"}
						className={cn(
							"relative min-h-0 min-w-0 cursor-zoom-in rounded-md border-0 bg-transparent p-0 outline-none focus-visible:ring-2 focus-visible:ring-amber/60 focus-visible:ring-offset-4 focus-visible:ring-offset-forest-void",
							device === "Android" ? "viewer-fit-mobile" : "viewer-fit-desktop",
							zoomed && "cursor-grab active:cursor-grabbing",
						)}
					>
						{showSkeleton && (
							<div
								role="status"
								aria-label="Loading screenshot"
								data-testid="screenshot-skeleton"
								className="pointer-events-none absolute inset-0 flex items-center justify-center rounded-md border border-forest-edge-hi bg-forest-panel shadow-[0_28px_72px_rgba(0,0,0,0.72)] motion-safe:animate-pulse"
							>
								<ImageIcon className="size-8 text-sage/45" aria-hidden="true" />
							</div>
						)}
						{isImageError && (
							<div
								role="alert"
								className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 rounded-md border border-forest-edge-hi bg-forest-panel px-4 text-center shadow-[0_28px_72px_rgba(0,0,0,0.72)]"
							>
								<ImageIcon className="size-7 text-sage/60" aria-hidden="true" />
								<span className="font-pixel text-xs text-sage">Failed to load screenshot</span>
							</div>
						)}
						<AnimatePresence mode="wait" initial={false}>
							<m.img
								key={path}
								ref={handleImageRef}
								src={path}
								alt={screen.description}
								draggable={false}
								onLoad={handleImageLoad}
								onError={handleImageError}
								style={transform}
								initial={{ opacity: isImageLoaded ? 0.25 : 0 }}
								animate={{
									opacity: isImageLoaded ? 1 : 0,
									transition: { duration: reduced ? 0 : 0.16, ease: "easeOut" },
								}}
								exit={{
									opacity: 0.25,
									transition: { duration: reduced ? 0 : 0.1, ease: "easeIn" },
								}}
								className="box-border size-full rounded-md border border-forest-edge-hi object-contain shadow-[0_28px_72px_rgba(0,0,0,0.72)]"
							/>
						</AnimatePresence>
					</button>
				</div>

				{/* Floating header pills let zoomed screenshots pan smoothly underneath both bars. */}
				<div className="pointer-events-none absolute inset-x-0 top-[max(0.75rem,env(safe-area-inset-top))] z-10 flex flex-col-reverse items-center gap-1.5 px-3 sm:top-4 sm:flex-row sm:items-center sm:justify-between sm:gap-2 sm:px-5">
					<DialogTitle
						aria-live="polite"
						className="pointer-events-auto max-w-[calc(100vw-1.5rem)] truncate rounded-md border border-forest-edge-hi/75 bg-forest-void/80 px-2.5 py-1 font-pixel text-[10px] tracking-wide text-cream shadow-[0_10px_30px_-10px_rgba(0,0,0,0.85)] backdrop-blur-md sm:max-w-none sm:px-3 sm:py-2 sm:text-xs"
					>
						{screen.title + " on " + device}
					</DialogTitle>

					<div className="pointer-events-auto flex max-w-full shrink-0 items-center gap-1 rounded-md border border-forest-edge-hi/75 bg-forest-void/80 p-1 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.85)] backdrop-blur-md sm:gap-1.5">
						<div
							role="group"
							aria-label="Preview device"
							className="relative isolate inline-flex shrink-0 items-center gap-0.5 rounded-[5px] bg-forest-ink/70 p-1"
						>
							{DEVICES.map((name) => {
								const Icon = name === "Desktop" ? Monitor : Smartphone
								const isSelected = device === name
								return (
									<button
										key={name}
										type="button"
										title={name}
										aria-label={name}
										aria-pressed={isSelected}
										onClick={() => {
											setDevice(name)
											controls.reset()
										}}
										className={cn(
											"relative z-10 inline-flex h-7 shrink-0 cursor-pointer items-center gap-1.5 rounded-xs px-2 font-pixel text-[11px] transition-colors duration-150 sm:px-2.5",
											isSelected ? "text-amber" : "text-sage hover:text-cream",
										)}
									>
										<Icon className="size-3.5" aria-hidden="true" />
										<span className="hidden md:inline">{name}</span>
									</button>
								)
							})}
							<ActiveIndicator />
						</div>

						<span className="hidden h-5 w-px bg-forest-edge/80 sm:block" aria-hidden="true" />

						<div className="flex shrink-0 items-center gap-0.5">
							<button
								type="button"
								aria-label="Zoom out"
								title="Zoom out (-)"
								onClick={() => {
									controls.zoomOut()
								}}
								className="hidden size-8 cursor-pointer items-center justify-center rounded-[5px] text-sage transition-colors hover:bg-forest-raised hover:text-amber sm:inline-flex"
							>
								<Minus className="size-3.5" aria-hidden="true" />
							</button>

							<button
								type="button"
								aria-label="Zoom screenshot"
								aria-pressed={zoomed}
								title={zoomed ? "Fit to screen (0)" : "Zoom in (+)"}
								onClick={() => {
									controls.toggle()
								}}
								className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-1 rounded-[5px] px-1.5 font-mono text-[11px] text-cream tabular-nums transition-colors hover:bg-forest-raised hover:text-amber sm:gap-1.5 sm:px-2"
							>
								<ZoomIcon className="size-3.5 text-amber" aria-hidden="true" />
								<span ref={percentRef} className="min-w-[3.2ch] text-right">
									100%
								</span>
							</button>

							<button
								type="button"
								aria-label="Zoom in"
								title="Zoom in (+)"
								onClick={() => {
									controls.zoomIn()
								}}
								className="hidden size-8 cursor-pointer items-center justify-center rounded-[5px] text-sage transition-colors hover:bg-forest-raised hover:text-amber sm:inline-flex"
							>
								<Plus className="size-3.5" aria-hidden="true" />
							</button>
						</div>

						<span className="h-5 w-px shrink-0 bg-forest-edge/80" aria-hidden="true" />

						<DialogClose
							aria-label="Close preview"
							className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-[5px] text-cream-soft transition-colors hover:bg-forest-raised hover:text-amber"
						>
							<X className="size-4" aria-hidden="true" />
						</DialogClose>
					</div>
				</div>

				<div className="pointer-events-none absolute inset-x-0 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-10 flex justify-center px-3 sm:bottom-4">
					<div className="pointer-events-auto flex max-w-full items-center gap-1 rounded-md border border-forest-edge-hi/75 bg-forest-void/80 p-1 shadow-[0_12px_36px_-10px_rgba(0,0,0,0.85)] backdrop-blur-md sm:gap-1.5">
						<button
							type="button"
							aria-label="Previous screenshot"
							onClick={() => {
								move(-1)
							}}
							className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-[5px] text-cream-soft transition-colors hover:bg-forest-raised hover:text-amber sm:size-9"
						>
							<ChevronLeft className="size-4" aria-hidden="true" />
						</button>

						<div className="flex min-w-0 snap-x snap-mandatory scrollbar-none items-center gap-1 overflow-x-auto overscroll-x-contain [&::-webkit-scrollbar]:hidden">
							{VIEWER_SCREENS.map((item) => {
								const isActive = item === screen
								return (
									<button
										type="button"
										key={item.id}
										ref={isActive ? activeThumbRef : undefined}
										aria-label={"Show " + item.title}
										aria-pressed={isActive}
										onClick={() => {
											select(item)
										}}
										className={cn(
											"shrink-0 cursor-pointer snap-center overflow-hidden rounded-xs border-2 p-0.5 transition-[border-color,opacity]",
											isActive
												? "border-amber opacity-100"
												: "border-transparent opacity-55 hover:opacity-90",
										)}
									>
										<img
											src={"/" + item.id + suffix}
											alt=""
											className="h-8 w-11 shrink-0 object-contain sm:h-9 sm:w-14"
										/>
									</button>
								)
							})}
						</div>

						<button
							type="button"
							aria-label="Next screenshot"
							onClick={() => {
								move(1)
							}}
							className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-[5px] text-cream-soft transition-colors hover:bg-forest-raised hover:text-amber sm:size-9"
						>
							<ChevronRight className="size-4" aria-hidden="true" />
						</button>
					</div>
				</div>
			</DialogPopup>
		</>
	)
}

export default ScreenshotViewer
