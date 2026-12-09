import type { ReactNode } from 'react'
import type { ThemeMode } from '../types'
import { ThemeContext } from './ThemeContext'
import useAppTheme from './useAppTheme'

// Wrap the app once. Sets <html data-theme>, persists the user's override under `storageKey`.
export interface ThemeProviderProps {
	children?: ReactNode
	/** localStorage key that remembers the user's choice. */
	storageKey?: string
	/** Also set the favicon for the active theme, on `<link id="app-favicon">` (added when missing). */
	favicon?: boolean
	/** Title embedded in the fan favicon SVG. */
	faviconTitle?: string
	/** Your own icon URLs for the light and dark theme, instead of the fan. */
	faviconHref?: { light: string; dark: string }
	/** Follow the app's theme (`theme`, default) or the browser's colour scheme (`system`, which the tab strip uses). */
	faviconMode?: 'theme' | 'system'
	/** Offer a third `system` mode that follows the device theme, and make it the default. */
	allowSystem?: boolean
	/** Theme used until the user chooses: `light`, `dark` or `system` (follow the device; the default). */
	defaultTheme?: ThemeMode
}

const ThemeProvider = ({
	children,
	storageKey,
	favicon = false,
	faviconTitle,
	faviconHref,
	faviconMode,
	allowSystem,
	defaultTheme,
}: ThemeProviderProps) => {
	const theme = useAppTheme({ storageKey, favicon, faviconTitle, faviconHref, faviconMode, allowSystem, defaultTheme })
	return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>
}

export default ThemeProvider
