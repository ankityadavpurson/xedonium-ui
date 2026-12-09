// Writes dist/theme-init.js: the theme init script with the default options, for a static index.html that cannot call
// getThemeInitScript() (Vite, Nx, plain HTML). Copy it next to the page, or paste its contents into an inline <script>.
// Runs after `vite build`, from the built module, so the file is always the same script the function returns.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const root = path.join(import.meta.dirname, '..')
const { getThemeInitScript } = await import(pathToFileURL(path.join(root, 'dist/theme/initScript.js')).href)

const header =
	'/* xedonium theme init (default storage key and theme; for other options use getThemeInitScript). Load it with a ' +
	'plain, blocking <script> in <head>, before the stylesheet. */\n'
fs.writeFileSync(path.join(root, 'dist/theme-init.js'), `${header}${getThemeInitScript()}\n`)
