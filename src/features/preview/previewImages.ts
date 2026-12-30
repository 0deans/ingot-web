import type { PreviewDevice, ScreenId } from "./screens.ts"

export const previewWidths = {
	Desktop: [320, 480, 640, 960],
	Android: [80, 120, 160, 240, 320],
} as const

export const getPreviewName = (id: ScreenId, device: PreviewDevice) => {
	return device === "Android" ? id + "-mobile" : id
}

export const getPreviewSources = (id: ScreenId, device: PreviewDevice) => {
	const name = getPreviewName(id, device)
	const original = "/" + name + ".webp"
	const originalWidth = device === "Android" ? 390 : 1120
	const candidates = previewWidths[device].map((width) => {
		return "/responsive/" + name + "-" + width + ".webp " + width + "w"
	})
	candidates.push(original + " " + originalWidth + "w")
	return { src: original, srcSet: candidates.join(", ") }
}
