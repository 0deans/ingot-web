import { Download, Laptop, Monitor, Play, Smartphone, Terminal } from "lucide-react"
import { useState } from "react"
import DownloadFormatsPopover from "@/features/downloads/components/DownloadFormatsPopover"
import ReleaseArchiveDialog from "@/features/downloads/components/ReleaseArchiveDialog"
import { useReleases } from "@/features/downloads/components/ReleasesProvider"
import { useDetectedPlatform } from "@/features/downloads/hooks/useDetectedPlatform"
import {
	getInstallersForPlatform,
	isPlatform,
	platforms,
	type Platform,
} from "@/features/downloads/releases"
import ActiveIndicator from "@/features/shell/components/ActiveIndicator"
import { cn } from "@/shared/lib/utils"
import { buttonVariants } from "@/shared/ui/button"
import { TabsList, TabsPanel, TabsRoot, TabsTab } from "@/shared/ui/tabs"

const PLATFORM_ICONS: Record<Platform, typeof Monitor> = {
	Windows: Monitor,
	macOS: Laptop,
	Linux: Terminal,
	Android: Smartphone,
}

const PlatformDownloadBox = () => {
	const { latestRelease } = useReleases()
	const detectedPlatform = useDetectedPlatform()

	const [manualPlatform, setManualPlatform] = useState<Platform | null>(null)

	const platform = manualPlatform ?? detectedPlatform

	const handlePlatformChange = (value: string | number | null) => {
		if (isPlatform(value)) {
			setManualPlatform(value)
		}
	}

	const [activePrimary, ...activeOthers] = getInstallersForPlatform(latestRelease, platform)

	return (
		<div className="space-y-2">
			<TabsRoot
				value={platform}
				onValueChange={handlePlatformChange}
				className="pixel-shadow overflow-hidden rounded-md border border-forest-edge-hi/85 bg-forest-panel"
			>
				<TabsList
					aria-label="Download platform"
					className="flex w-full rounded-none border-x-0 border-t-0 border-b border-forest-edge/90 bg-forest-void p-1 shadow-none"
				>
					{platforms.map((name) => {
						const Icon = PLATFORM_ICONS[name]
						return (
							<TabsTab
								key={name}
								value={name}
								className="min-h-9 flex-1 px-2 py-1.5 text-[11px] sm:min-h-0 sm:px-3"
							>
								<Icon
									className="hidden size-3.5 shrink-0 text-sage/75 transition-colors duration-75 group-hover:text-cream-soft group-aria-selected:text-amber sm:block"
									aria-hidden="true"
								/>
								<span>{name}</span>
							</TabsTab>
						)
					})}
					<ActiveIndicator />
				</TabsList>

				<div className="grid">
					{platforms.map((name) => {
						const [primary] = getInstallersForPlatform(latestRelease, name)
						const isActive = platform === name

						if (!primary) {
							return (
								<TabsPanel
									key={name}
									value={name}
									keepMounted
									className={cn(
										"col-start-1 row-start-1 flex h-14 items-center px-3.5",
										!isActive && "pointer-events-none invisible flex!",
									)}
								>
									<p className="font-mono text-xs text-sage">
										No {name} build in {latestRelease.tag}.
									</p>
								</TabsPanel>
							)
						}

						return (
							<TabsPanel
								key={name}
								value={name}
								keepMounted
								className={cn(
									"col-start-1 row-start-1 flex h-14 items-center justify-between gap-2.5 bg-forest-void px-3 sm:gap-3 sm:px-3.5",
									!isActive && "pointer-events-none invisible flex!",
								)}
							>
								<div className="flex min-w-0 items-center gap-2 font-mono text-xs text-cream sm:text-[13px]">
									<span className="shrink-0 font-pixel text-amber" aria-hidden="true">
										&gt;
									</span>
									<span className="truncate" title={primary.file}>
										{primary.file}
									</span>
								</div>

								<a
									href={primary.href}
									download={primary.file}
									className={cn(
										buttonVariants({ variant: "ingot", size: "sm" }),
										"h-9 shrink-0 px-3 sm:h-8 sm:px-3.5",
									)}
								>
									<Download className="size-3.5" aria-hidden="true" />
									<span>Download</span>
								</a>
							</TabsPanel>
						)
					})}
				</div>
			</TabsRoot>

			<div className="flex flex-col items-start gap-1.5 px-0.5 font-mono text-[11px] text-sage sm:h-6 sm:flex-row sm:flex-nowrap sm:items-center sm:justify-between sm:gap-x-3">
				<span className="truncate">
					{activePrimary
						? activePrimary.label + " · " + activePrimary.arch
						: "No installer published"}
				</span>
				<div className="flex shrink-0 flex-wrap items-center gap-x-2 gap-y-1 sm:flex-nowrap sm:gap-x-2.5">
					{activeOthers.length > 0 && (
						<>
							<DownloadFormatsPopover formats={activeOthers} releaseTag={latestRelease.tag} />
							<span
								className="hidden h-3 w-px bg-forest-edge-hi min-[345px]:block"
								aria-hidden="true"
							/>
						</>
					)}
					<ReleaseArchiveDialog
						initialPlatform={platform}
						trigger={
							<span className="inline-flex h-8 items-center gap-1.5 font-pixel text-[10px] whitespace-nowrap text-cream-soft transition-colors hover:text-amber sm:h-6 sm:text-[11px]">
								<Play className="size-2.5 fill-emerald-glow text-emerald-glow" aria-hidden="true" />
								<span>Browse all releases</span>
							</span>
						}
					/>
				</div>
			</div>
		</div>
	)
}

export default PlatformDownloadBox
