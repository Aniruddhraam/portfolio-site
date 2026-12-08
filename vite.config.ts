import { defineConfig, type Plugin } from "vite"
import { portfolioData } from "./src/data/portfolioData.ts"
import { renderPortfolio } from "./src/render.ts"

const escapeRegExp = (value: string): string =>
	value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")

const prerenderPortfolio = (): Plugin => ({
	name: "prerender-portfolio",
	transformIndexHtml: {
		order: "pre",
		async handler(html, ctx) {
			if (ctx.server) {
				const dataMod = await ctx.server.ssrLoadModule(
					"/src/data/portfolioData.ts",
				)
				const renderMod = await ctx.server.ssrLoadModule("/src/render.ts")
				return html.replace(
					"<!--APP_HTML-->",
					() => renderMod.renderPortfolio(dataMod.portfolioData),
				)
			}
			return html.replace(
				"<!--APP_HTML-->",
				() => renderPortfolio(portfolioData),
			)
		},
	},
	handleHotUpdate({ file, server }) {
		if (
			file.endsWith("portfolioData.ts") ||
			file.endsWith("render.ts") ||
			file.endsWith("icons.ts")
		) {
			server.ws.send({ type: "full-reload" })
			return []
		}
	},
})

const inlineAssets = (): Plugin => ({
	name: "inline-assets",
	apply: "build",
	enforce: "post",
	generateBundle(_, bundle) {
		const htmlAsset = bundle["index.html"]
		if (!htmlAsset || htmlAsset.type !== "asset") return

		let html = (
			typeof htmlAsset.source === "string"
				? htmlAsset.source
				: new TextDecoder().decode(htmlAsset.source)
		)
			.replace(/>\s+</g, "><")
			.replace(/\s{2,}/g, " ")
			.trim()

		for (const [fileName, item] of Object.entries(bundle)) {
			if (item.type === "asset" && fileName.endsWith(".css")) {
				const css = (
					typeof item.source === "string"
						? item.source
						: new TextDecoder().decode(item.source)
				).trim()
				const linkRe = new RegExp(
					`<link[^>]+href=["'][^"']*${escapeRegExp(fileName)}["'][^>]*>`,
				)
				if (linkRe.test(html)) {
					html = html.replace(linkRe, () => `<style>${css}</style>`)
					delete bundle[fileName]
				}
			} else if (item.type === "chunk" && fileName.endsWith(".js")) {
				const code = item.code.trim()
				const scriptRe = new RegExp(
					`<script[^>]+src=["'][^"']*${escapeRegExp(fileName)}["'][^>]*></script>`,
				)
				if (scriptRe.test(html)) {
					html = html.replace(
						scriptRe,
						() => `<script type="module">${code}</script>`,
					)
					delete bundle[fileName]
				}
			}
		}

		htmlAsset.source = html
	},
})

export default defineConfig({
	plugins: [prerenderPortfolio(), inlineAssets()],
	build: {
		modulePreload: false,
	},
})
