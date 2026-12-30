import { mkdir } from "node:fs/promises"
import sharp from "sharp"
import { getPreviewName, previewWidths } from "../src/features/preview/previewImages.ts"
import { VIEWER_SCREENS } from "../src/features/preview/screens.ts"

const output = "public/responsive"
await mkdir(output, { recursive: true })

await sharp("public/art/hero-forge-portrait-640.webp")
	.avif({ quality: 52, effort: 6 })
	.toFile(output + "/hero-forge-portrait-640.avif")

const resize = async (path: string, name: string, width: number) => {
	await sharp(path)
		.resize({ width })
		.webp({ quality: 88, effort: 5 })
		.toFile(output + "/" + name + "-" + width + ".webp")
}

for (const { id } of VIEWER_SCREENS) {
	for (const device of ["Desktop", "Android"] as const) {
		const name = getPreviewName(id, device)
		await Promise.all(
			previewWidths[device].map((width) => {
				return resize("public/" + name + ".webp", name, width)
			}),
		)
	}
}

for (const icon of ["anvil", "beacon", "chest", "map", "pairing"]) {
	const name = "spot-" + icon
	await resize("public/art/" + name + "-256.webp", name, 144)
}
