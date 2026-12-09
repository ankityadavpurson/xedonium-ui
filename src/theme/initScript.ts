import type { ThemeMode } from '../types'
import { DEFAULT_THEME_STORAGE_KEY } from './constants'

export interface ThemeInitScriptOptions {
	/** Must match the `storageKey` of your ThemeProvider. */
	storageKey?: string
	/** Must match the `defaultTheme` of your ThemeProvider (default `system`). */
	defaultTheme?: ThemeMode
	/**
	 * Also set `color-scheme` for the theme (default true), so scrollbars and form controls match it before the
	 * stylesheet loads.
	 */
	colorScheme?: boolean
	/**
	 * Page background per theme (any CSS colour) until the stylesheet loads, e.g. the `--color-app-bg` of your theme.
	 * Without it the page stays the browser's default (white) for that moment.
	 */
	background?: { light?: string; dark?: string }
}

// A JSON string that is also safe inside an inline <script> (no `</script>` or `<!--`)
const toScript = (value: unknown) => JSON.stringify(value).replace(/</g, '\\u003c')

// Rejects what could end the declaration or the rule it is written into
const cssValue = (value: string, name: string) => {
	if (/[;{}<>\\]/.test(value)) throw new TypeError(`getThemeInitScript: ${name} is not a plain CSS colour: ${value}`)
	return value.trim()
}

// :where() keeps the specificity at zero, so styles.css (and the app's own CSS) take over as soon as they load
const initStyles = ({ colorScheme = true, background = {} }: ThemeInitScriptOptions) =>
	(['light', 'dark'] as const)
		.map(theme => {
			const declarations = [
				colorScheme ? `color-scheme:${theme}` : '',
				background[theme] ? `background-color:${cssValue(background[theme], `background.${theme}`)}` : '',
			].filter(Boolean)
			return declarations.length ? `:where(html[data-theme=${theme}]){${declarations.join(';')}}` : ''
		})
		.join('')

/**
 * JavaScript source that sets `<html data-theme>` before the first paint, using the same rules as ThemeProvider: the
 * saved choice, else `defaultTheme`, with `system` resolved from the device. It also sets `color-scheme` (and, with
 * `background`, the page colour) for that theme until the stylesheet loads, so nothing flashes in the wrong theme.
 * Put it in an inline `<script>` in the document head (for example `_document` in Next.js) so a stored or default
 * theme shows without a flash while the app hydrates. Values are encoded, so any `storageKey` is safe to embed.
 * For a static `index.html`, `xedonium/theme-init.js` is this script with the default options.
 */
export const getThemeInitScript = ({
	storageKey = DEFAULT_THEME_STORAGE_KEY,
	defaultTheme = 'system',
	...styleOptions
}: ThemeInitScriptOptions = {}): string => {
	const css = initStyles(styleOptions)
	return (
		`(function(){var k=${toScript(storageKey)},d=${toScript(defaultTheme)},s=null;` +
		`try{s=localStorage.getItem(k)}catch(e){}` +
		`try{var m=s==='light'||s==='dark'||s==='system'?s:d,` +
		`t=m==='light'||m==='dark'?m:matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light',` +
		`r=document.documentElement;r.setAttribute('data-theme',t);` +
		(css
			? `var c=document.createElement('style');c.setAttribute('data-xedonium-theme-init','');` +
				`c.textContent=${toScript(css)};(document.head||r).appendChild(c);`
			: '') +
		`}catch(e){}})()`
	)
}
