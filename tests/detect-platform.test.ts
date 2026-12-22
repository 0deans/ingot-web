import { describe, expect, it } from "vitest"
import { detectPlatform } from "@/features/downloads/lib/detectPlatform"

describe("detectPlatform", () => {
	it("detects Windows from Client Hints or user agent", () => {
		expect(detectPlatform({ uaPlatform: "Windows" })).toBe("Windows")
		expect(detectPlatform({ userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64)" })).toBe(
			"Windows",
		)
	})

	it("detects macOS and ignores iOS devices", () => {
		expect(detectPlatform({ uaPlatform: "macOS" })).toBe("macOS")
		expect(detectPlatform({ userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 14_5)" })).toBe(
			"macOS",
		)
		expect(
			detectPlatform({
				userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X)",
				legacyPlatform: "iPhone",
			}),
		).toBe("Windows")
	})

	it("prefers Android over Linux when both tokens appear", () => {
		expect(
			detectPlatform({
				userAgent: "Mozilla/5.0 (Linux; Android 14; Pixel 8)",
				legacyPlatform: "Linux armv8l",
			}),
		).toBe("Android")
		expect(detectPlatform({ uaPlatform: "Android", legacyPlatform: "Linux armv8l" })).toBe(
			"Android",
		)
	})

	it("detects desktop Linux and falls back to Windows for unknown environments", () => {
		expect(
			detectPlatform({
				userAgent: "Mozilla/5.0 (X11; Linux x86_64)",
				legacyPlatform: "Linux x86_64",
			}),
		).toBe("Linux")
		expect(detectPlatform({ userAgent: "jsdom/31.0" })).toBe("Windows")
		expect(detectPlatform({})).toBe("Windows")
	})
})
