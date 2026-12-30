import { Dialog } from "@base-ui/react/dialog"
import {
	Activity,
	Braces,
	Expand,
	FolderInput,
	Gamepad2,
	Globe,
	History,
	LayoutPanelLeft,
	Map as MapIcon,
	PackageSearch,
	Palette,
	ScrollText,
	Server,
	ShieldCheck,
	Smartphone,
	UserCheck,
	Wifi,
} from "lucide-react"
import { AnimatePresence, m, useReducedMotion } from "motion/react"
import { lazy, Suspense, useCallback, useState } from "react"
import PreviewDeviceFrame from "@/features/preview/components/PreviewDeviceFrame"
import { useScreenBlend } from "@/features/preview/hooks/useScreenBlend"
import {
	isScreenId,
	VIEWER_SCREENS,
	type PreviewDevice,
	type PreviewScreen,
	type ScreenId,
} from "@/features/preview/screens"
import ActiveIndicator from "@/features/shell/components/ActiveIndicator"
import { forgeEase } from "@/features/shell/components/SiteMotion"
import { useBelowFoldReveal } from "@/shared/hooks/useBelowFoldReveal"
import { cn } from "@/shared/lib/utils"
import Button from "@/shared/ui/button"
import { TabsList, TabsPanel, TabsRoot, TabsTab } from "@/shared/ui/tabs"

const SCREEN_ARTWORK: Record<ScreenId, string> = {
	play: "/responsive/spot-anvil-144.webp",
	servers: "/responsive/spot-beacon-144.webp",
	appearance: "/responsive/spot-chest-144.webp",
	remote: "/responsive/spot-pairing-144.webp",
}

const SCREEN_BULLET_ICONS: Record<ScreenId, readonly (typeof Activity)[]> = {
	play: [PackageSearch, FolderInput, History],
	servers: [Activity, Globe, MapIcon],
	appearance: [LayoutPanelLeft, Braces, UserCheck],
	remote: [Wifi, ShieldCheck, ScrollText],
}

interface ScreenInfoContentProps {
	screen: PreviewScreen
	animated?: boolean
	asHeading?: boolean
}

const ScreenInfoContent = ({
	screen,
	animated = false,
	asHeading = true,
}: ScreenInfoContentProps) => {
	const reduced = useReducedMotion()
	const shouldAnimate = animated && !reduced
	const bulletIcons = SCREEN_BULLET_ICONS[screen.id]

	return (
		<div className="flex flex-col gap-4">
			<div className="flex items-center justify-between gap-3 border-b border-forest-edge pb-3.5">
				<div>
					<p className="font-pixel text-[11px] tracking-[0.12em] text-emerald-glow uppercase">
						{screen.title}
					</p>
					{asHeading ? (
						<h3 className="display-crisp mt-1 text-2xl leading-none text-cream sm:text-[28px]">
							{screen.tagline}
						</h3>
					) : (
						<p className="display-crisp mt-1 text-2xl leading-none text-cream sm:text-[28px]">
							{screen.tagline}
						</p>
					)}
				</div>
				<m.img
					initial={shouldAnimate ? { opacity: 0.4, scale: 0.88 } : false}
					animate={shouldAnimate ? { opacity: 1, scale: 1 } : undefined}
					transition={{ duration: 0.28, ease: forgeEase }}
					src={SCREEN_ARTWORK[screen.id]}
					alt=""
					width={56}
					height={56}
					loading="lazy"
					decoding="async"
					className="size-14 shrink-0 rounded-sm mask-[radial-gradient(closest-side,black_55%,transparent_100%)] object-cover mix-blend-lighten"
				/>
			</div>

			<p className="text-sm leading-relaxed text-sage">{screen.description}</p>

			<ul className="space-y-2.5">
				{screen.bullets.map((bullet, index) => {
					const BulletIcon = bulletIcons[index] ?? Activity
					return (
						<m.li
							key={bullet}
							initial={shouldAnimate ? { opacity: 0, x: -6 } : false}
							animate={shouldAnimate ? { opacity: 1, x: 0 } : undefined}
							transition={{ duration: 0.22, delay: 0.04 + index * 0.045, ease: forgeEase }}
							className="flex items-start gap-2.5 text-sm text-cream-soft"
						>
							<span
								aria-hidden="true"
								className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-xs bg-amber/10 ring-1 ring-amber/25"
							>
								<BulletIcon className="size-3 text-amber" />
							</span>
							<span>{bullet}</span>
						</m.li>
					)
				})}
			</ul>
		</div>
	)
}

const TAB_ICONS: Record<ScreenId, typeof Gamepad2> = {
	play: Gamepad2,
	servers: Server,
	appearance: Palette,
	remote: Smartphone,
}

const loadScreenshotViewer = () => {
	return import("@/features/preview/components/ScreenshotViewer")
}

const ScreenshotViewer = lazy(loadScreenshotViewer)

interface PreviewGalleryProps {
	initialScreen?: ScreenId
}

const TABS_LIST_VARIANTS = {
	hidden: { opacity: 0, y: 12 },
	visible: {
		opacity: 1,
		y: 0,
		transition: { duration: 0.36, delay: 0.1, ease: forgeEase },
	},
}

const INSPECT_BUTTON_VARIANTS = {
	hidden: { opacity: 0, y: 10 },
	visible: {
		opacity: 1,
		y: 0,
		transition: { duration: 0.32, delay: 0.16, ease: forgeEase },
	},
}

const SIDE_PANEL_VARIANTS = {
	hidden: { opacity: 0, y: 18 },
	visible: {
		opacity: 1,
		y: 0,
		transition: { duration: 0.44, delay: 0.22, ease: forgeEase },
	},
}

const PreviewGallery = ({ initialScreen = "play" }: PreviewGalleryProps) => {
	const tabsReveal = useBelowFoldReveal<HTMLDivElement>()
	const inspectReveal = useBelowFoldReveal<HTMLDivElement>()
	const panelReveal = useBelowFoldReveal<HTMLDivElement>()
	const [selected, setSelected] = useState<ScreenId>(initialScreen)
	const [visited, setVisited] = useState<readonly ScreenId[]>([initialScreen])
	const [viewerOpen, setViewerOpen] = useState(false)
	const [viewerDevice, setViewerDevice] = useState<PreviewDevice>("Desktop")

	const blend = useScreenBlend(selected)
	const reduced = useReducedMotion()

	const handleInspect = useCallback((device: PreviewDevice) => {
		setViewerDevice(device)
		setViewerOpen(true)
	}, [])

	const screen = VIEWER_SCREENS.find((item) => {
		return item.id === selected
	})

	if (!screen) {
		throw new Error("Unknown preview screen")
	}

	const handleSelectScreen = (value: string | number | null) => {
		if (isScreenId(value)) {
			setVisited((screens) => {
				return screens.includes(value) ? screens : [...screens, value]
			})
			setSelected(value)
		}
	}

	const infoDuration = reduced ? 0 : 0.2

	return (
		<>
			<TabsRoot id="tour" value={selected} onValueChange={handleSelectScreen} className="space-y-6">
				<div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
					<m.div
						ref={tabsReveal.ref}
						variants={TABS_LIST_VARIANTS}
						initial={false}
						animate={tabsReveal.animate}
						className="w-full max-w-full sm:w-auto"
					>
						<TabsList
							aria-label="Ingot screenshots"
							className="grid w-full grid-cols-2 backdrop-blur-xs sm:inline-flex sm:w-auto sm:flex-nowrap"
						>
							{VIEWER_SCREENS.map(({ id, title }) => {
								const Icon = TAB_ICONS[id]
								return (
									<TabsTab
										key={id}
										value={id}
										className="min-h-9 px-3 py-2 text-[11px] sm:min-h-0 sm:px-3.5 sm:py-1.5 sm:text-xs"
									>
										<Icon
											className="size-3.5 shrink-0 text-sage/80 transition-colors duration-150 group-hover:text-cream-soft group-aria-selected:text-amber"
											aria-hidden="true"
										/>
										<span>{title}</span>
									</TabsTab>
								)
							})}
							<ActiveIndicator />
						</TabsList>
					</m.div>

					<m.div
						ref={inspectReveal.ref}
						variants={INSPECT_BUTTON_VARIANTS}
						initial={false}
						animate={inspectReveal.animate}
						className="hidden sm:block"
					>
						<Button
							type="button"
							variant="frame"
							size="sm"
							aria-label={"Inspect " + screen.title + " fullscreen"}
							onPointerEnter={() => {
								void loadScreenshotViewer()
							}}
							onFocus={() => {
								void loadScreenshotViewer()
							}}
							onClick={() => {
								handleInspect("Desktop")
							}}
						>
							<Expand className="size-3.5 text-amber" aria-hidden="true" />
							<span>Inspect fullscreen</span>
						</Button>
					</m.div>
				</div>

				<div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
					<div className="grid grid-cols-[repeat(100,minmax(0,1fr))] items-center pb-5 lg:col-span-7 lg:pb-6">
						<PreviewDeviceFrame
							blend={blend}
							visited={visited}
							screen={screen}
							device="Desktop"
							onInspect={handleInspect}
						/>
						<PreviewDeviceFrame
							blend={blend}
							visited={visited}
							screen={screen}
							device="Android"
							onInspect={handleInspect}
						/>
					</div>

					<m.div
						ref={panelReveal.ref}
						variants={SIDE_PANEL_VARIANTS}
						initial={false}
						animate={panelReveal.animate}
						className="lg:col-span-5"
					>
						<TabsPanel
							value={selected}
							keepMounted
							className="pixel-shadow flex flex-col justify-between gap-4 overflow-hidden rounded-sm border border-forest-edge-hi bg-forest-panel/90 p-5 sm:p-6"
						>
							<div className="grid">
								{/* Hidden stack reserves the tallest tab's height at every viewport width to prevent layout shift. */}
								{VIEWER_SCREENS.map((item) => {
									return (
										<div
											key={item.id}
											aria-hidden="true"
											className={cn(
												"pointer-events-none invisible col-start-1 row-start-1 select-none",
											)}
										>
											<ScreenInfoContent screen={item} asHeading={false} />
										</div>
									)
								})}

								<AnimatePresence mode="wait" initial={false}>
									<m.div
										key={screen.id}
										initial={{ opacity: 0, y: 6 }}
										animate={{
											opacity: 1,
											y: 0,
											transition: { duration: infoDuration, ease: forgeEase },
										}}
										exit={{
											opacity: 0,
											y: -5,
											transition: { duration: reduced ? 0 : 0.12, ease: "easeIn" },
										}}
										className="col-start-1 row-start-1"
									>
										<ScreenInfoContent screen={screen} animated />
									</m.div>
								</AnimatePresence>
							</div>

							<p className="border-t border-forest-edge pt-3.5 font-pixel text-[10px] tracking-[0.1em] text-sage/85 uppercase">
								Tap or click either frame to zoom &amp; compare
							</p>
						</TabsPanel>
					</m.div>
				</div>
			</TabsRoot>

			<Dialog.Root open={viewerOpen} onOpenChange={setViewerOpen}>
				<AnimatePresence>
					{viewerOpen && (
						<Dialog.Portal keepMounted>
							<Suspense fallback={null}>
								<ScreenshotViewer initialScreen={screen} initialDevice={viewerDevice} />
							</Suspense>
						</Dialog.Portal>
					)}
				</AnimatePresence>
			</Dialog.Root>
		</>
	)
}

export default PreviewGallery
