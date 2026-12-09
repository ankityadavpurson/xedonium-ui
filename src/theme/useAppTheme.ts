import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import type { Theme, ThemeMode } from '../types'
import { DEFAULT_THEME_STORAGE_KEY } from './constants'
import { buildFaviconHref } from './favicon'
import { getStoredThemeOverride, getSystemTheme } from './systemTheme'

// Tracks the OS theme plus a user override (persisted), mirrors the result to <html data-theme>,
// and, when `favicon` is true, sets the favicon for the active theme on <link id="app-favicon"> (adding it if missing).
export interface UseAppThemeOptions {
	storageKey?: string
	/**
	 * Set the favicon for the active theme (default `false`, as on ThemeProvider): the fan, or your own `faviconHref`.
	 * Only `<link id="app-favicon">` (and `#app-favicon-dark` with `faviconMode="system"`) is written; it is added
	 * when missing, and any other icon link on the page is left alone.
	 */
	favicon?: boolean
	/** Title embedded in the fan favicon SVG. */
	faviconTitle?: string
	/** Your own icon URLs for the light and dark theme, instead of the fan. */
	faviconHref?: { light: string; dark: string }
	/**
	 * What the favicon follows: the app's theme (`theme`, the default), or the browser's colour scheme (`system`), which
	 * the browser's tab strip uses. `system` writes a light and a dark `<link media="(prefers-color-scheme: ...)">`.
	 */
	faviconMode?: 'theme' | 'system'
	/**
	 * Offer a `system` mode that follows the device theme, and make it the default. `toggleTheme` then cycles
	 * system -> light -> dark -> system. Without it, the device theme is followed until the user toggles (the default).
	 */
	allowSystem?: boolean
	/**
	 * The theme used until the user chooses one: `light`, `dark`, or `system` (follow the device, the default).
	 * Picking the default again clears the saved choice, so the default is never stored as if the user had chosen it.
	 */
	defaultTheme?: ThemeMode
}

type ViewTransition = { finished: Promise<void>; ready?: Promise<void>; updateCallbackDone?: Promise<void> }
type ViewTransitionDocument = Document & { startViewTransition?: (update: () => void) => ViewTransition }

const ignore = () => {}

const isMode = (value: unknown): value is ThemeMode => value === 'light' || value === 'dark' || value === 'system'

const prefersReducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

// Only links with these ids are managed. A missing one is added after the app's own icon links, so it wins, and the
// favicon works without any index.html setup. The fan is an SVG; your own icon's type is left to the browser.
const setIconLink = (id: string, href: string, media: string | null, isFan: boolean) => {
	let link = document.getElementById(id) as HTMLLinkElement | null
	if (!link) {
		link = document.createElement('link')
		link.id = id
		link.rel = 'icon'
		document.head.appendChild(link)
	}
	if (isFan) link.setAttribute('type', 'image/svg+xml')
	else link.removeAttribute('type')
	if (media) link.setAttribute('media', media)
	else link.removeAttribute('media')
	link.setAttribute('href', href)
}

const useAppTheme = ({
	storageKey = DEFAULT_THEME_STORAGE_KEY,
	favicon = false,
	faviconTitle = '',
	faviconHref,
	faviconMode = 'theme',
	allowSystem = false,
	defaultTheme: requestedDefault = 'system',
}: UseAppThemeOptions = {}) => {
	const [systemTheme, setSystemTheme] = useState<Theme>(getSystemTheme)
	const defaultTheme: ThemeMode = isMode(requestedDefault) ? requestedDefault : 'system'
	// The saved choice, or null while the user has not chosen (the default applies)
	const [choice, setChoice] = useState<ThemeMode | null>(() => getStoredThemeOverride(storageKey))
	const themeMode: ThemeMode = choice ?? defaultTheme
	const activeTheme: Theme = themeMode === 'system' ? systemTheme : themeMode

	useEffect(() => {
		if (typeof window === 'undefined') return undefined

		const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
		const handleThemeChange = (event: MediaQueryListEvent) => setSystemTheme(event.matches ? 'dark' : 'light')

		mediaQuery.addEventListener('change', handleThemeChange)
		return () => mediaQuery.removeEventListener('change', handleThemeChange)
	}, [])

	useEffect(() => {
		try {
			if (choice) window.localStorage.setItem(storageKey, choice)
			else window.localStorage.removeItem(storageKey)
		} catch {
			// storage blocked: theme still works for this session
		}
	}, [choice, storageKey])

	useEffect(() => {
		document.documentElement.setAttribute('data-theme', activeTheme)
	}, [activeTheme])

	// The theme the favicon shows; null when it follows the browser (both icons are written, each with a media query)
	const faviconTheme: Theme | null = faviconMode === 'system' ? null : activeTheme
	const lightHref = faviconHref?.light
	const darkHref = faviconHref?.dark
	useEffect(() => {
		if (!favicon) return
		const hrefFor = (theme: Theme) =>
			(theme === 'light' ? lightHref : darkHref) || buildFaviconHref(theme, faviconTitle)
		if (faviconTheme) {
			setIconLink('app-favicon', hrefFor(faviconTheme), null, !(faviconTheme === 'light' ? lightHref : darkHref))
			document.getElementById('app-favicon-dark')?.remove()
		} else {
			setIconLink('app-favicon', hrefFor('light'), '(prefers-color-scheme: light)', !lightHref)
			setIconLink('app-favicon-dark', hrefFor('dark'), '(prefers-color-scheme: dark)', !darkHref)
		}
	}, [favicon, faviconTheme, faviconTitle, lightHref, darkHref])

	// Crossfades the whole page with the View Transitions API (the colour transitions are paused meanwhile so the
	// new snapshot is not captured half-faded). Browsers without it, users who prefer reduced motion, and hidden
	// tabs (where the browser aborts the transition) just get the per-element colour transitions from styles.css.
	const setThemeMode = (mode: ThemeMode) => {
		// Choosing the default clears the saved choice; anything else is saved (including `system` under a light / dark default)
		const override = mode === defaultTheme ? null : mode
		const next: Theme = mode === 'system' ? systemTheme : mode
		const root = document.documentElement
		const doc = document as ViewTransitionDocument
		if (next === activeTheme || !doc.startViewTransition || doc.hidden || prefersReducedMotion()) {
			setChoice(override)
			return
		}
		root.setAttribute('data-theme-switching', '')
		const transition = doc.startViewTransition(() =>
			flushSync(() => {
				root.setAttribute('data-theme', next)
				setChoice(override)
			})
		)
		const done = () => root.removeAttribute('data-theme-switching')
		transition.finished.then(done, done)
		// An aborted transition (for example the tab is hidden mid-switch) rejects these too; the update callback
		// still runs, so the theme changes either way and the rejections are only noise
		transition.ready?.catch(ignore)
		transition.updateCallbackDone?.catch(ignore)
	}

	const toggleTheme = () => {
		if (!allowSystem) return setThemeMode(activeTheme === 'dark' ? 'light' : 'dark')
		setThemeMode(themeMode === 'system' ? 'light' : themeMode === 'light' ? 'dark' : 'system')
	}

	return { activeTheme, themeMode, setThemeMode, allowSystem, toggleTheme }
}

export default useAppTheme
