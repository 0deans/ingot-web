export interface Point {
	x: number
	y: number
}

export interface View extends Point {
	scale: number
}

export interface Size {
	width: number
	height: number
}

export interface Geometry {
	viewport: Size
	image: Size
}

export const fit: View = { x: 0, y: 0, scale: 1 }

const clampAxis = (value: number, scaled: number, available: number): number => {
	const limit = Math.max(0, (scaled - available) / 2)
	return Math.min(limit, Math.max(-limit, value))
}

export const coverScale = ({ viewport, image }: Geometry): number => {
	if (!image.width || !image.height) {
		return 2
	}
	return Math.max(2, viewport.width / image.width, viewport.height / image.height)
}

export const zoomAt = (
	geometry: Geometry,
	current: View,
	requested: number,
	origin: Point,
	destination: Point = origin,
): View => {
	const { viewport, image } = geometry
	const maxScale = Math.max(8, coverScale(geometry))
	const scale = Math.max(1, Math.min(maxScale, requested))
	if (scale === 1) {
		return fit
	}
	// Coordinates are relative to the viewport center so pinch gestures stay anchored under the fingers.
	const ratio = scale / current.scale
	const x = destination.x - (origin.x - current.x) * ratio
	const y = destination.y - (origin.y - current.y) * ratio
	return {
		scale,
		x: clampAxis(x, image.width * scale, viewport.width),
		y: clampAxis(y, image.height * scale, viewport.height),
	}
}
