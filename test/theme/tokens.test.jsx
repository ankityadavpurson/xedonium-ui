import fs from 'node:fs'
import path from 'node:path'
import preset from '../../tailwind-preset.js'

// Reads the colour tokens of styles.css: the light values on :root, with the dark ones over them
const css = fs.readFileSync(path.join(import.meta.dirname, '../../src/styles.css'), 'utf8')
const block = selector => {
	const start = css.indexOf(`${selector} {\n\t--`)
	return css.slice(start, css.indexOf('}', start))
}
const read = text =>
	Object.fromEntries([...text.matchAll(/--([\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [name, value.trim()]))
const light = read(block(':root'))
const dark = { ...light, ...read(block("html[data-theme='dark']")) }

const rgb = (tokens, name) => {
	const value = tokens[name]
	const alias = value.match(/^var\(--([\w-]+)\)$/)
	return alias ? rgb(tokens, alias[1]) : value.split(/\s+/).map(Number)
}
const luminance = channels => {
	const [r, g, b] = channels.map(c => {
		const v = c / 255
		return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
	})
	return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const contrast = (a, b) => {
	const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
	return (hi + 0.05) / (lo + 0.05)
}
// A tint at `alpha` over a surface, as `bg-status-*/15` draws it
const over = (surface, tint, alpha) => surface.map((c, i) => c * (1 - alpha) + tint[i] * alpha)

const TONES = ['success', 'warning', 'danger', 'info']

describe('status colour tokens', () => {
	it.each(['light', 'dark'])('meet AA contrast in the %s theme', theme => {
		const tokens = theme === 'light' ? light : dark
		for (const tone of TONES) {
			const solid = rgb(tokens, `color-status-${tone}-solid`)
			expect(contrast(solid, rgb(tokens, `color-status-${tone}-solid-text`)), `${tone} solid`).toBeGreaterThanOrEqual(
				4.5
			)
			const text = rgb(tokens, `color-status-${tone}-text`)
			for (const surface of ['color-app-bg', 'color-app-card']) {
				const base = rgb(tokens, surface)
				expect(contrast(text, base), `${tone} text on ${surface}`).toBeGreaterThanOrEqual(4.5)
				// the strongest tint a component draws behind status text (Alert, Chip, NetworkConnection: 15%)
				const tinted = over(base, rgb(tokens, `color-status-${tone}`), 0.15)
				expect(contrast(text, tinted), `${tone} text on its tint over ${surface}`).toBeGreaterThanOrEqual(4.5)
			}
		}
	})

	it('are all defined, and the preset and the Tailwind v4 theme expose every one', () => {
		const v4 = fs.readFileSync(path.join(import.meta.dirname, '../../src/tailwind-v4.css'), 'utf8')
		const names = [
			'app-tint',
			'app-link',
			'app-link-hover',
			...TONES.flatMap(tone => ['', '-text', '-solid', '-solid-text'].map(part => `status-${tone}${part}`)),
		]
		for (const name of names) {
			expect(light[`color-${name}`], name).toBeDefined()
			expect(preset.theme.extend.colors[name], name).toBe(`rgb(var(--color-${name}) / <alpha-value>)`)
			expect(v4, name).toContain(`--color-${name}: rgb(var(--color-${name}));`)
		}
	})

	it('keep the old look by default: tint follows soft, links follow the text colours', () => {
		expect(light['color-app-tint']).toBe('var(--color-app-soft)')
		expect(light['color-app-link']).toBe('var(--color-app-text)')
		expect(light['color-app-link-hover']).toBe('var(--color-app-strong)')
	})
})
