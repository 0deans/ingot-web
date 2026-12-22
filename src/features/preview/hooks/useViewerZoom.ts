import { animate, useMotionValue, useReducedMotion } from "motion/react"
import {
	useCallback,
	useLayoutEffect,
	useRef,
	useState,
	type KeyboardEvent,
	type MouseEvent,
	type PointerEvent as ReactPointerEvent,
} from "react"
import {
	coverScale,
	fit,
	zoomAt,
	type Point,
	type View,
} from "@/features/preview/lib/viewerGeometry"

const center: Point = { x: 0, y: 0 }

const gesture = (pointers: Map<number, Point>) => {
	const [a, b] = pointers.values()
	if (!a) {
		return null
	}
	if (!b) {
		return { point: a, distance: 0 }
	}
	return {
		point: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 },
		distance: Math.hypot(a.x - b.x, a.y - b.y),
	}
}

export const useViewerZoom = (path: string) => {
	const stage = useRef<HTMLDivElement>(null)
	const image = useRef<HTMLButtonElement>(null)
	const moved = useRef(false)
	const animation = useRef<{ stop: () => void } | null>(null)

	const [zoomed, setZoomed] = useState(false)

	const reduced = useReducedMotion()
	const x = useMotionValue(0)
	const y = useMotionValue(0)
	const scale = useMotionValue(1)

	const geometry = useCallback(() => {
		const viewport = stage.current
		const frame = image.current
		if (!viewport || !frame) {
			throw new Error("Screenshot viewer is not mounted")
		}
		return {
			viewport: { width: viewport.clientWidth, height: viewport.clientHeight },
			image: { width: frame.offsetWidth, height: frame.offsetHeight },
		}
	}, [])

	const current = (): View => {
		return { x: x.get(), y: y.get(), scale: scale.get() }
	}

	const apply = (view: View) => {
		x.set(view.x)
		y.set(view.y)
		scale.set(view.scale)
	}

	const transitionTo = (target: View) => {
		animation.current?.stop()
		setZoomed(target.scale > 1)
		if (reduced) {
			apply(target)
			return
		}
		const start = current()
		animation.current = animate(0, 1, {
			duration: 0.2,
			ease: "easeOut",
			onUpdate: (p) => {
				apply({
					scale: start.scale + (target.scale - start.scale) * p,
					x: start.x + (target.x - start.x) * p,
					y: start.y + (target.y - start.y) * p,
				})
			},
		})
	}

	const toggle = (point: Point = center) => {
		const size = geometry()
		transitionTo(zoomed ? fit : zoomAt(size, current(), coverScale(size), point))
	}

	const click = (event: MouseEvent<HTMLButtonElement> | ReactPointerEvent<HTMLButtonElement>) => {
		if (event.type === "click" && !event.detail) {
			toggle()
			return
		}
		if (moved.current || !stage.current) {
			return
		}
		const rect = stage.current.getBoundingClientRect()
		toggle({
			x: event.clientX - rect.left - rect.width / 2,
			y: event.clientY - rect.top - rect.height / 2,
		})
	}

	const touchEnd = (event: ReactPointerEvent<HTMLButtonElement>) => {
		if (event.pointerType !== "touch" || moved.current) {
			return
		}
		// A pinch can suppress the browser's next synthesized click.
		click(event)
		moved.current = true
	}

	const keyDown = (event: KeyboardEvent) => {
		if (event.ctrlKey || event.metaKey || event.altKey) {
			return
		}
		const start = current()
		const shift = { x: 0, y: 0 }
		switch (event.key) {
			case "+":
			case "=":
				transitionTo(zoomAt(geometry(), start, start.scale * 1.4, center))
				break
			case "-":
				transitionTo(zoomAt(geometry(), start, start.scale / 1.4, center))
				break
			case "0":
				transitionTo(fit)
				break
			case "ArrowRight":
				shift.x = -70
				break
			case "ArrowLeft":
				shift.x = 70
				break
			case "ArrowUp":
				shift.y = 70
				break
			case "ArrowDown":
				shift.y = -70
				break
			default:
				return
		}
		if (shift.x || shift.y) {
			if (!zoomed) {
				return
			}
			transitionTo(zoomAt(geometry(), start, start.scale, center, shift))
		}
		event.preventDefault()
	}

	useLayoutEffect(() => {
		const element = stage.current
		if (!element) {
			return
		}
		const pointers = new Map<number, Point>()
		const reset = () => {
			animation.current?.stop()
			pointers.clear()
			moved.current = false
			x.set(0)
			y.set(0)
			scale.set(1)
			setZoomed(false)
		}
		reset()
		const point = (event: WheelEvent | PointerEvent): Point => {
			const rect = element.getBoundingClientRect()
			return {
				x: event.clientX - rect.left - rect.width / 2,
				y: event.clientY - rect.top - rect.height / 2,
			}
		}
		const update = (factor: number, from: Point, to: Point = from) => {
			animation.current?.stop()
			const start = { x: x.get(), y: y.get(), scale: scale.get() }
			const next = zoomAt(geometry(), start, start.scale * factor, from, to)
			x.set(next.x)
			y.set(next.y)
			scale.set(next.scale)
			setZoomed(next.scale > 1)
		}
		const wheel = (event: WheelEvent) => {
			event.preventDefault()
			let pixels = event.deltaY
			if (event.deltaMode === 1) {
				pixels *= 16
			}
			if (event.deltaMode === 2) {
				pixels *= element.clientHeight
			}
			const sensitivity = event.ctrlKey ? 0.01 : 0.002
			update(Math.exp(-pixels * sensitivity), point(event))
		}
		const down = (event: PointerEvent) => {
			if (event.button !== 0 || pointers.size >= 2) {
				return
			}
			if (!pointers.size) {
				moved.current = false
			} else {
				moved.current = true
			}
			pointers.set(event.pointerId, point(event))
			if (event.target instanceof Element) {
				event.target.setPointerCapture(event.pointerId)
			}
		}
		const move = (event: PointerEvent) => {
			if (!pointers.has(event.pointerId)) {
				return
			}
			const before = gesture(pointers)
			if (!before) {
				return
			}
			const next = point(event)
			if (!moved.current && Math.hypot(next.x - before.point.x, next.y - before.point.y) < 4) {
				return
			}
			moved.current = true
			pointers.set(event.pointerId, next)
			const after = gesture(pointers)
			if (!after) {
				return
			}
			const factor = before.distance > 0 ? after.distance / before.distance : 1
			update(factor, before.point, after.point)
		}
		const up = (event: PointerEvent) => {
			pointers.delete(event.pointerId)
		}
		element.addEventListener("wheel", wheel, { passive: false })
		element.addEventListener("pointerdown", down)
		element.addEventListener("pointermove", move)
		element.addEventListener("pointerup", up)
		element.addEventListener("pointercancel", up)
		element.addEventListener("lostpointercapture", up)
		let width = element.clientWidth
		let height = element.clientHeight
		const observer =
			typeof ResizeObserver === "undefined"
				? null
				: new ResizeObserver(() => {
						if (width === element.clientWidth && height === element.clientHeight) {
							return
						}
						width = element.clientWidth
						height = element.clientHeight
						reset()
					})
		observer?.observe(element)
		return () => {
			animation.current?.stop()
			observer?.disconnect()
			element.removeEventListener("wheel", wheel)
			element.removeEventListener("pointerdown", down)
			element.removeEventListener("pointermove", move)
			element.removeEventListener("pointerup", up)
			element.removeEventListener("pointercancel", up)
			element.removeEventListener("lostpointercapture", up)
		}
	}, [path, x, y, scale, geometry])

	const zoomBy = (factor: number) => {
		const start = current()
		transitionTo(zoomAt(geometry(), start, start.scale * factor, center))
	}

	return {
		stage,
		image,
		zoomed,
		scaleValue: scale,
		transform: { x, y, scale },
		controls: {
			toggle,
			zoomIn: () => {
				zoomBy(1.4)
			},
			zoomOut: () => {
				zoomBy(1 / 1.4)
			},
			click,
			touchEnd,
			keyDown,
			reset: () => {
				transitionTo(fit)
			},
		},
	}
}
