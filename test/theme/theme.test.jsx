import { act, fireEvent, render, renderHook, screen } from '@testing-library/react'
import { ThemeContext, useTheme } from '../../src/theme/ThemeContext'
import ThemeProvider from '../../src/theme/ThemeProvider'
import { DEFAULT_THEME_STORAGE_KEY, THEME_FAVICON_COLORS } from '../../src/theme/constants'
import { buildFaviconHref } from '../../src/theme/favicon'
import { getStoredThemeOverride, getSystemTheme } from '../../src/theme/systemTheme'
import { getThemeInitScript } from '../../src/theme/initScript'
import useAppTheme from '../../src/theme/useAppTheme'

const mockMedia = dark => {
	const listeners = new Set()
	window.matchMedia = vi.fn(() => ({
		matches: dark,
		addEventListener: (_, fn) => listeners.add(fn),
		removeEventListener: (_, fn) => listeners.delete(fn),
	}))
	return { emit: matches => listeners.forEach(fn => fn({ matches })), listeners }
}

beforeEach(() => {
	window.localStorage.clear()
	document.head.innerHTML = ''
})

describe('systemTheme', () => {
	it('reads the system theme', () => {
		mockMedia(true)
		expect(getSystemTheme()).toBe('dark')
		mockMedia(false)
		expect(getSystemTheme()).toBe('light')
	})
	it('reads a valid stored override only', () => {
		expect(getStoredThemeOverride()).toBeNull()
		window.localStorage.setItem(DEFAULT_THEME_STORAGE_KEY, 'dark')
		expect(getStoredThemeOverride()).toBe('dark')
		window.localStorage.setItem('k', 'system')
		expect(getStoredThemeOverride('k')).toBe('system')
		window.localStorage.setItem('k', 'purple')
		expect(getStoredThemeOverride('k')).toBeNull()
	})
	it('tolerates blocked storage', () => {
		vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
			throw new Error('blocked')
		})
		expect(getStoredThemeOverride()).toBeNull()
	})
})

describe('buildFaviconHref', () => {
	it('builds a data URI with theme colours and title', () => {
		for (const theme of ['light', 'dark']) {
			const href = buildFaviconHref(theme, 'My App')
			expect(href.startsWith('data:image/svg+xml,')).toBe(true)
			const svg = decodeURIComponent(href.replace('data:image/svg+xml,', ''))
			expect(svg).toContain(THEME_FAVICON_COLORS[theme].outer)
			expect(svg).toContain('My App')
		}
		expect(buildFaviconHref('dark')).toContain('data:')
	})
})

describe('ThemeContext', () => {
	it('has defaults', () => {
		const { result } = renderHook(() => useTheme())
		expect(result.current.activeTheme).toBe('dark')
		expect(result.current.themeMode).toBe('dark')
		expect(result.current.allowSystem).toBe(false)
		expect(() => result.current.setThemeMode('system')).not.toThrow()
		expect(() => result.current.toggleTheme()).not.toThrow()
		expect(ThemeContext).toBeDefined()
	})
})

describe('useAppTheme', () => {
	it('follows the system theme and live changes', () => {
		const media = mockMedia(false)
		const { result, unmount } = renderHook(() => useAppTheme({ favicon: false }))
		expect(result.current.activeTheme).toBe('light')
		expect(document.documentElement.dataset.theme).toBe('light')
		act(() => media.emit(true))
		expect(result.current.activeTheme).toBe('dark')
		act(() => media.emit(false))
		expect(result.current.activeTheme).toBe('light')
		unmount()
		expect(media.listeners.size).toBe(0)
	})

	it('toggles, persists, and restores', () => {
		mockMedia(false)
		const { result } = renderHook(() => useAppTheme({ favicon: false, storageKey: 'k' }))
		act(() => result.current.toggleTheme())
		expect(result.current.activeTheme).toBe('dark')
		expect(window.localStorage.getItem('k')).toBe('dark')
		act(() => result.current.toggleTheme())
		expect(result.current.activeTheme).toBe('light')
		const again = renderHook(() => useAppTheme({ favicon: false, storageKey: 'k' }))
		expect(again.result.current.activeTheme).toBe('light')
	})

	describe('defaultTheme', () => {
		it('uses the default instead of the device theme until the user chooses, without storing it', () => {
			mockMedia(true)
			const { result } = renderHook(() => useAppTheme({ favicon: false, defaultTheme: 'light', storageKey: 'd' }))
			expect(result.current.activeTheme).toBe('light')
			expect(result.current.themeMode).toBe('light')
			expect(document.documentElement).toHaveAttribute('data-theme', 'light')
			expect(window.localStorage.getItem('d')).toBeNull()
		})

		it('stores a different choice, and clears it when the default is chosen again', () => {
			mockMedia(true)
			const { result } = renderHook(() => useAppTheme({ favicon: false, defaultTheme: 'light', storageKey: 'd' }))
			act(() => result.current.toggleTheme())
			expect([result.current.themeMode, result.current.activeTheme]).toEqual(['dark', 'dark'])
			expect(window.localStorage.getItem('d')).toBe('dark')
			act(() => result.current.toggleTheme())
			expect([result.current.themeMode, result.current.activeTheme]).toEqual(['light', 'light'])
			expect(window.localStorage.getItem('d')).toBeNull()
		})

		it('a stored choice wins over the default, and an invalid default falls back to system', () => {
			mockMedia(false)
			window.localStorage.setItem('d', 'dark')
			expect(
				renderHook(() => useAppTheme({ favicon: false, defaultTheme: 'light', storageKey: 'd' })).result.current
					.activeTheme
			).toBe('dark')
			window.localStorage.clear()
			mockMedia(true)
			const { result } = renderHook(() => useAppTheme({ favicon: false, defaultTheme: 'purple', storageKey: 'd' }))
			expect(result.current.themeMode).toBe('system')
			expect(result.current.activeTheme).toBe('dark')
		})

		it('keeps the device choice when it is not the default, and cycles with allowSystem', () => {
			const media = mockMedia(true)
			const { result } = renderHook(() =>
				useAppTheme({ favicon: false, allowSystem: true, defaultTheme: 'light', storageKey: 'd' })
			)
			// light (default) -> dark -> system -> light
			act(() => result.current.toggleTheme())
			expect(result.current.themeMode).toBe('dark')
			act(() => result.current.toggleTheme())
			expect([result.current.themeMode, result.current.activeTheme]).toEqual(['system', 'dark'])
			expect(window.localStorage.getItem('d')).toBe('system')
			act(() => media.emit(false))
			expect(result.current.activeTheme).toBe('light')
			expect(
				renderHook(() => useAppTheme({ favicon: false, defaultTheme: 'light', storageKey: 'd' })).result.current
					.themeMode
			).toBe('system')
			act(() => result.current.toggleTheme())
			expect(result.current.themeMode).toBe('light')
			expect(window.localStorage.getItem('d')).toBeNull()
		})
	})

	describe('getThemeInitScript', () => {
		const run = (script, { stored, dark }) => {
			document.documentElement.removeAttribute('data-theme')
			window.localStorage.clear()
			if (stored) window.localStorage.setItem('k', stored)
			mockMedia(dark)
			new Function(script)()
			return document.documentElement.getAttribute('data-theme')
		}

		it('applies the saved choice, else the default, resolving system from the device', () => {
			const script = getThemeInitScript({ storageKey: 'k', defaultTheme: 'light' })
			expect(run(script, { dark: true })).toBe('light')
			expect(run(script, { stored: 'dark', dark: false })).toBe('dark')
			expect(run(script, { stored: 'system', dark: true })).toBe('dark')
			expect(run(script, { stored: 'bogus', dark: true })).toBe('light')
			const system = getThemeInitScript({ storageKey: 'k' })
			expect(run(system, { dark: true })).toBe('dark')
			expect(run(system, { dark: false })).toBe('light')
		})

		it('encodes the options safely and uses the default key', () => {
			expect(getThemeInitScript({ storageKey: '"; alert(1); "' })).toContain('"\\"; alert(1); \\""')
			expect(getThemeInitScript()).toContain(JSON.stringify(DEFAULT_THEME_STORAGE_KEY))
		})
	})

	describe('system mode (allowSystem)', () => {
		it('defaults to following the device, and keeps following it live', () => {
			const media = mockMedia(true)
			const { result } = renderHook(() => useAppTheme({ favicon: false, allowSystem: true }))
			expect(result.current.themeMode).toBe('system')
			expect(result.current.activeTheme).toBe('dark')
			act(() => media.emit(false))
			expect(result.current.activeTheme).toBe('light')
			expect(result.current.themeMode).toBe('system')
		})

		it('cycles system -> light -> dark -> system and only stores a fixed choice', () => {
			mockMedia(true)
			const { result } = renderHook(() => useAppTheme({ favicon: false, allowSystem: true, storageKey: 's' }))
			act(() => result.current.toggleTheme())
			expect([result.current.themeMode, result.current.activeTheme]).toEqual(['light', 'light'])
			expect(window.localStorage.getItem('s')).toBe('light')
			act(() => result.current.toggleTheme())
			expect([result.current.themeMode, result.current.activeTheme]).toEqual(['dark', 'dark'])
			act(() => result.current.toggleTheme())
			expect([result.current.themeMode, result.current.activeTheme]).toEqual(['system', 'dark'])
			expect(window.localStorage.getItem('s')).toBeNull()
		})

		it('setThemeMode picks a mode directly, and without allowSystem the toggle stays two-way', () => {
			mockMedia(false)
			const { result } = renderHook(() => useAppTheme({ favicon: false, storageKey: 'p' }))
			expect(result.current.allowSystem).toBe(false)
			act(() => result.current.setThemeMode('dark'))
			expect(result.current.activeTheme).toBe('dark')
			act(() => result.current.setThemeMode('system'))
			expect(result.current.activeTheme).toBe('light')
			expect(window.localStorage.getItem('p')).toBeNull()
			act(() => result.current.toggleTheme())
			act(() => result.current.toggleTheme())
			expect(result.current.themeMode).toBe('light')
		})
	})

	describe('smooth switching', () => {
		afterEach(() => {
			delete document.startViewTransition
			document.documentElement.removeAttribute('data-theme-switching')
		})

		it('runs the change inside a view transition and pauses element transitions meanwhile', async () => {
			mockMedia(false)
			let finish
			const finished = new Promise(resolve => (finish = resolve))
			document.startViewTransition = vi.fn(update => {
				update()
				return { finished }
			})
			const { result } = renderHook(() => useAppTheme({ favicon: false, storageKey: 'k' }))
			act(() => result.current.toggleTheme())
			expect(document.startViewTransition).toHaveBeenCalledTimes(1)
			expect(result.current.activeTheme).toBe('dark')
			expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
			expect(document.documentElement).toHaveAttribute('data-theme-switching')
			await act(async () => finish())
			expect(document.documentElement).not.toHaveAttribute('data-theme-switching')
		})

		it('skips the view transition when the user prefers reduced motion', () => {
			window.matchMedia = vi.fn(query => ({
				matches: query.includes('reduce'),
				addEventListener: () => {},
				removeEventListener: () => {},
			}))
			document.startViewTransition = vi.fn()
			const { result } = renderHook(() => useAppTheme({ favicon: false }))
			act(() => result.current.toggleTheme())
			expect(document.startViewTransition).not.toHaveBeenCalled()
			expect(result.current.activeTheme).toBe('dark')
		})

		it('skips the view transition while the document is hidden', () => {
			mockMedia(false)
			Object.defineProperty(document, 'hidden', { configurable: true, value: true })
			document.startViewTransition = vi.fn()
			const { result } = renderHook(() => useAppTheme({ storageKey: 'k' }))
			act(() => result.current.toggleTheme())
			expect(document.startViewTransition).not.toHaveBeenCalled()
			expect(result.current.activeTheme).toBe('dark')
			expect(document.documentElement).not.toHaveAttribute('data-theme-switching')
			delete document.hidden
		})

		it('still switches, without an unhandled rejection, when the browser aborts the transition', async () => {
			mockMedia(false)
			const aborted = () =>
				Promise.reject(new Error('Transition was aborted because of invalid state (Document hidden)'))
			const unhandled = vi.fn()
			globalThis.process.on('unhandledRejection', unhandled)
			document.startViewTransition = vi.fn(update => {
				update()
				return { finished: aborted(), ready: aborted(), updateCallbackDone: aborted() }
			})
			const { result } = renderHook(() => useAppTheme({ storageKey: 'k' }))
			act(() => result.current.toggleTheme())
			await act(async () => new Promise(resolve => setTimeout(resolve)))
			globalThis.process.off('unhandledRejection', unhandled)
			expect(unhandled).not.toHaveBeenCalled()
			expect(result.current.activeTheme).toBe('dark')
			expect(document.documentElement).not.toHaveAttribute('data-theme-switching')
		})
	})

	it('toggles from a dark system theme to light', () => {
		mockMedia(true)
		const { result } = renderHook(() => useAppTheme({ favicon: false }))
		act(() => result.current.toggleTheme())
		expect(result.current.activeTheme).toBe('light')
	})

	it('survives blocked storage writes', () => {
		mockMedia(false)
		vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
			throw new Error('blocked')
		})
		vi.spyOn(Storage.prototype, 'removeItem').mockImplementation(() => {
			throw new Error('blocked')
		})
		const { result } = renderHook(() => useAppTheme({ favicon: false }))
		act(() => result.current.toggleTheme())
		expect(result.current.activeTheme).toBe('dark')
	})

	it('leaves the favicon alone by default, like ThemeProvider', () => {
		mockMedia(false)
		document.head.innerHTML = '<link rel="icon" href="/x.ico">'
		renderHook(() => useAppTheme())
		expect(document.getElementById('app-favicon')).toBeNull()
		expect(document.head.querySelectorAll('link')).toHaveLength(1)
		expect(document.head.querySelector('link').getAttribute('href')).toBe('/x.ico')
	})

	it('creates and updates the favicon link', () => {
		mockMedia(false)
		const { result } = renderHook(() => useAppTheme({ favicon: true, faviconTitle: 'T' }))
		const link = document.getElementById('app-favicon')
		expect(link).not.toBeNull()
		expect(link.getAttribute('type')).toBe('image/svg+xml')
		const before = link.getAttribute('href')
		act(() => result.current.toggleTheme())
		expect(document.getElementById('app-favicon').getAttribute('href')).not.toBe(before)
	})

	it('reuses an app-favicon link', () => {
		mockMedia(false)
		document.head.innerHTML = '<link id="app-favicon" rel="icon" href="/x.ico">'
		renderHook(() => useAppTheme({ favicon: true }))
		expect(document.head.querySelectorAll('link')).toHaveLength(1)
		expect(document.head.querySelector('link').getAttribute('href')).toContain('data:image/svg+xml')
	})

	it("never rewrites the app's own icon links, and adds its link after them", () => {
		mockMedia(false)
		document.head.innerHTML = '<link rel="icon" href="/x.ico"><link rel="apple-touch-icon" href="/t.png">'
		renderHook(() => useAppTheme({ favicon: true }))
		const links = document.head.querySelectorAll('link')
		expect(links).toHaveLength(3)
		expect(links[0].getAttribute('href')).toBe('/x.ico')
		expect(links[1].getAttribute('href')).toBe('/t.png')
		expect(links[2].id).toBe('app-favicon')
		expect(links[2].getAttribute('href')).toContain('data:image/svg+xml')
	})
})

describe('ThemeProvider', () => {
	it('provides the theme to consumers', () => {
		mockMedia(false)
		const Consumer = () => {
			const { activeTheme, toggleTheme } = useTheme()
			return <button onClick={toggleTheme}>{activeTheme}</button>
		}
		render(
			<ThemeProvider storageKey="p">
				<Consumer />
			</ThemeProvider>
		)
		fireEvent.click(screen.getByRole('button'))
		expect(screen.getByRole('button')).toHaveTextContent('dark')
		expect(document.getElementById('app-favicon')).toBeNull()
	})
})
