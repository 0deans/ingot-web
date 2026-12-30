import { useCallback, useId, useSyncExternalStore } from "react"

interface AtmosphereWarpRegionProps {
	src: string
	imageWidth: number
	imageHeight: number
	regionX: number
	regionY: number
	regionWidth: number
	regionHeight: number
	maskCenterX: number
	maskCenterY: number
	maskRadiusX: number
	maskRadiusY: number
	baseFrequency: string
	baseFrequencyValues: string
	duration: string
	scale: number
	seed: number
}

const AtmosphereWarpRegion = ({
	src,
	imageWidth,
	imageHeight,
	regionX,
	regionY,
	regionWidth,
	regionHeight,
	maskCenterX,
	maskCenterY,
	maskRadiusX,
	maskRadiusY,
	baseFrequency,
	baseFrequencyValues,
	duration,
	scale,
	seed,
}: AtmosphereWarpRegionProps) => {
	const reactId = useId()

	const mediaQuery = imageWidth > imageHeight ? "(min-width: 1024px)" : "(640px <= width < 1024px)"

	const subscribe = useCallback(
		(onStoreChange: () => void) => {
			if (typeof window.matchMedia !== "function") {
				return () => {}
			}
			const query = window.matchMedia(mediaQuery)
			query.addEventListener("change", onStoreChange)
			return () => {
				query.removeEventListener("change", onStoreChange)
			}
		},
		[mediaQuery],
	)

	const getSnapshot = useCallback(() => {
		if (typeof window.matchMedia !== "function") {
			return true
		}
		return window.matchMedia(mediaQuery).matches
	}, [mediaQuery])

	const matches = useSyncExternalStore(subscribe, getSnapshot, () => {
		return false
	})

	if (!matches) {
		return null
	}

	const safeId = reactId.replace(/:/g, "")
	const filterId = "warp-filter-" + safeId
	const gradientId = "warp-grad-" + safeId
	const maskId = "warp-mask-" + safeId

	const viewBox = regionX + " " + regionY + " " + regionWidth + " " + regionHeight
	const gradientTransform =
		"translate(" +
		maskCenterX +
		" " +
		maskCenterY +
		") scale(" +
		maskRadiusX +
		" " +
		maskRadiusY +
		")"

	return (
		<svg
			viewBox={viewBox}
			preserveAspectRatio="none"
			aria-hidden="true"
			focusable="false"
			className="pointer-events-none absolute overflow-hidden"
			style={{
				left: (regionX / imageWidth) * 100 + "%",
				top: (regionY / imageHeight) * 100 + "%",
				width: (regionWidth / imageWidth) * 100 + "%",
				height: (regionHeight / imageHeight) * 100 + "%",
			}}
		>
			<defs>
				{/* Scoped userSpaceOnUse bounds restrict displacement rasterization to only the active flame/water box. */}
				<filter
					id={filterId}
					filterUnits="userSpaceOnUse"
					colorInterpolationFilters="sRGB"
					x={regionX}
					y={regionY}
					width={regionWidth}
					height={regionHeight}
				>
					<feTurbulence
						type="fractalNoise"
						baseFrequency={baseFrequency}
						numOctaves={2}
						seed={seed}
						result="noise"
					>
						<animate
							attributeName="baseFrequency"
							values={baseFrequencyValues}
							dur={duration}
							repeatCount="indefinite"
						/>
					</feTurbulence>
					<feDisplacementMap in="SourceGraphic" in2="noise" scale={scale} />
				</filter>
				<radialGradient
					id={gradientId}
					gradientUnits="userSpaceOnUse"
					cx={0}
					cy={0}
					r={1}
					gradientTransform={gradientTransform}
				>
					<stop offset="32%" stopColor="#ffffff" stopOpacity={1} />
					<stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
				</radialGradient>
				<mask
					id={maskId}
					maskUnits="userSpaceOnUse"
					x={regionX}
					y={regionY}
					width={regionWidth}
					height={regionHeight}
				>
					<rect
						x={regionX}
						y={regionY}
						width={regionWidth}
						height={regionHeight}
						fill={"url(#" + gradientId + ")"}
					/>
				</mask>
			</defs>
			<g mask={"url(#" + maskId + ")"}>
				<image
					href={src}
					x={0}
					y={0}
					width={imageWidth}
					height={imageHeight}
					filter={"url(#" + filterId + ")"}
				/>
			</g>
		</svg>
	)
}

export default AtmosphereWarpRegion
