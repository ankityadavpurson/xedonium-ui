import { useEffect, useState, useSyncExternalStore, type ReactNode } from 'react'
import Button, { type ButtonProps } from './Button'
import type { ButtonVariant } from './buttonClass'
import Drawer from './Drawer'
import MenuIcon from './icons/Menu'
import useMediaQuery from '../hooks/useMediaQuery'

export type AppShellBreakpoint = 'sm' | 'md' | 'lg' | 'xl' | '2xl'

export interface AppShellSidebarContext {
	/** True when rendered inside the mobile Drawer. */
	inDrawer: boolean
	/** True when rendered as the icon rail (see `sidebarCollapsedBelow` and `sidebarCollapsed`). */
	collapsed: boolean
	/**
	 * Collapse or expand the inline sidebar (the user's choice wins over `sidebarCollapsedBelow`). Undefined in the
	 * drawer, so it can go straight to `Sidebar onCollapsedChange`, which shows a toggle only when it is set.
	 */
	setCollapsed?: (collapsed: boolean) => void
}

export interface AppShellProps {
	header?: ReactNode
	/**
	 * A node, or `(close, { inDrawer, collapsed, setCollapsed }) => node` to close the drawer on selection and to know
	 * where it is rendered (e.g. pass `collapsed` and `setCollapsed` to `Sidebar`).
	 */
	sidebar?: ReactNode | ((close: () => void, context: AppShellSidebarContext) => ReactNode)
	/** Below this breakpoint the sidebar moves into a Drawer opened from a menu button (default `md`). */
	drawerBelow?: Exclude<AppShellBreakpoint, '2xl'>
	/** Show the inline sidebar as an icon rail (`collapsed: true`) from `drawerBelow` up to this breakpoint. */
	sidebarCollapsedBelow?: Exclude<AppShellBreakpoint, 'sm'>
	/** Collapse the inline sidebar to the icon rail, whatever the width (controlled). */
	sidebarCollapsed?: boolean
	/** The user's starting choice when `sidebarCollapsed` is not set; leave it out to follow `sidebarCollapsedBelow`. */
	defaultSidebarCollapsed?: boolean
	/** Called when the sidebar asks to collapse or expand (through `setCollapsed`). */
	onSidebarCollapsedChange?: (collapsed: boolean) => void
	/** Remember the user's choice in `localStorage` under this key (when `sidebarCollapsed` is not set). */
	sidebarCollapsedStorageKey?: string
	/** Let the sidebar run the full height of the window, with the header only over the content column. */
	sidebarFullHeight?: boolean
	/** Title of the drawer shown on small screens. */
	sidebarTitle?: string
	/** Variant of the mobile menu button (default `secondary`). */
	menuButtonVariant?: ButtonVariant
	/** Extra props for the mobile menu button, e.g. `className` or `aria-label` (default "Open menu"). */
	menuButtonProps?: Omit<ButtonProps, 'variant' | 'children'>
	children?: ReactNode
	className?: string
}

const MIN_WIDTH: Record<AppShellBreakpoint, number> = { sm: 640, md: 768, lg: 1024, xl: 1280, '2xl': 1536 }

// Whole class names, so Tailwind finds them: the menu button hides, and the inline sidebar shows, at `drawerBelow`
const DRAWER: Record<Exclude<AppShellBreakpoint, '2xl'>, { menu: string; aside: string }> = {
	sm: { menu: 'sm:hidden', aside: 'hidden shrink-0 sm:block' },
	md: { menu: 'md:hidden', aside: 'hidden shrink-0 md:block' },
	lg: { menu: 'lg:hidden', aside: 'hidden shrink-0 lg:block' },
	xl: { menu: 'xl:hidden', aside: 'hidden shrink-0 xl:block' },
}

// The stored choice is shared by every AppShell with the same key, in this tab (listeners) and in others (storage event)
const listeners = new Set<() => void>()
const subscribeStored = (onChange: () => void) => {
	listeners.add(onChange)
	window.addEventListener('storage', onChange)
	return () => {
		listeners.delete(onChange)
		window.removeEventListener('storage', onChange)
	}
}
const readStored = (key: string | undefined): boolean | null => {
	if (!key) return null
	try {
		const value = window.localStorage.getItem(key)
		return value === 'true' ? true : value === 'false' ? false : null
	} catch {
		return null // storage blocked
	}
}
const writeStored = (key: string, value: boolean) => {
	try {
		window.localStorage.setItem(key, String(value))
	} catch {
		// storage blocked: the choice is kept for this page only
	}
	listeners.forEach(listener => listener())
}

/**
 * Application frame: header on top, `sidebar` on the left, scrolling `children` as the main area.
 * Below the `drawerBelow` breakpoint (default `md`) the sidebar moves into a Drawer opened from a menu button in the
 * header; the drawer closes by itself when the window grows past it, where the sidebar is shown inline.
 * `sidebar` may be a node, or a function `(close, { inDrawer, collapsed, setCollapsed }) => node` if it should close
 * the drawer on selection or adapt to where it is rendered. `sidebarCollapsedBelow="lg"` shows an icon rail from
 * `drawerBelow` up to `lg` (the render function receives `collapsed: true` there; render a `Sidebar collapsed={collapsed}`).
 * The user can also collapse it: pass `setCollapsed` to `Sidebar onCollapsedChange` for a toggle in its header. Their
 * choice wins over the width; `sidebarCollapsed` / `onSidebarCollapsedChange` control it, `defaultSidebarCollapsed`
 * sets where it starts and `sidebarCollapsedStorageKey` remembers it in `localStorage`.
 * `sidebarFullHeight` puts the sidebar beside the header instead of under it, so it owns the full height.
 * `menuButtonVariant` / `menuButtonProps` customise the menu button so it can match the header's other buttons.
 */
const AppShell = ({
	header,
	sidebar,
	sidebarTitle = 'Menu',
	drawerBelow = 'md',
	sidebarCollapsedBelow,
	sidebarCollapsed,
	defaultSidebarCollapsed,
	onSidebarCollapsedChange,
	sidebarCollapsedStorageKey,
	sidebarFullHeight = false,
	menuButtonVariant = 'secondary',
	menuButtonProps,
	children,
	className = '',
}: AppShellProps) => {
	const [open, setOpen] = useState(false)
	const close = () => setOpen(false)

	// Collapsed: the controlled value, else the user's choice (stored or in memory), else the width rule
	const wide = useMediaQuery(`(min-width: ${MIN_WIDTH[sidebarCollapsedBelow ?? 'lg']}px)`)
	const autoCollapsed = Boolean(sidebarCollapsedBelow) && !wide
	// No stored choice on a server or while hydrating, so the markup matches; it applies right after
	const stored = useSyncExternalStore(
		subscribeStored,
		() => readStored(sidebarCollapsedStorageKey),
		() => null
	)
	const [memory, setMemory] = useState<boolean | null>(defaultSidebarCollapsed ?? null)
	const choice = sidebarCollapsed ?? (sidebarCollapsedStorageKey ? (stored ?? defaultSidebarCollapsed ?? null) : memory)
	const collapsed = choice ?? autoCollapsed
	const setCollapsed = (next: boolean) => {
		if (sidebarCollapsed === undefined) {
			if (sidebarCollapsedStorageKey) writeStored(sidebarCollapsedStorageKey, next)
			else setMemory(next)
		}
		onSidebarCollapsedChange?.(next)
	}

	// Resizing up to the desktop layout shows the sidebar inline, so a lingering drawer must not stay open
	useEffect(() => {
		const query = window.matchMedia(`(min-width: ${MIN_WIDTH[drawerBelow]}px)`)
		const onChange = (event: MediaQueryListEvent) => event.matches && setOpen(false)
		query.addEventListener('change', onChange)
		return () => query.removeEventListener('change', onChange)
	}, [drawerBelow])

	const sidebarNode =
		typeof sidebar === 'function' ? sidebar(close, { inDrawer: false, collapsed, setCollapsed }) : sidebar

	const headerBar = (
		<header className="flex shrink-0 items-center gap-3 border-b border-app-border bg-app-card px-4 py-2">
			{sidebar && (
				<span className={DRAWER[drawerBelow].menu}>
					<Button
						variant={menuButtonVariant}
						aria-label="Open menu"
						{...menuButtonProps}
						onClick={event => {
							menuButtonProps?.onClick?.(event)
							setOpen(true)
						}}
					>
						<MenuIcon />
					</Button>
				</span>
			)}
			<div className="min-w-0 flex-1">{header}</div>
		</header>
	)
	const mainArea = <main className="relative min-w-0 flex-1 overflow-y-auto p-4 sm:p-6">{children}</main>
	const aside = sidebar && <aside className={DRAWER[drawerBelow].aside}>{sidebarNode}</aside>

	return (
		<div
			className={`relative flex h-screen overflow-hidden bg-app-bg text-app-text ${sidebarFullHeight ? 'flex-row' : 'flex-col'} ${className}`}
		>
			{sidebarFullHeight ? (
				<>
					{aside}
					<div className="flex min-h-0 min-w-0 flex-1 flex-col">
						{headerBar}
						{mainArea}
					</div>
				</>
			) : (
				<>
					{headerBar}
					<div className="flex min-h-0 flex-1">
						{aside}
						{mainArea}
					</div>
				</>
			)}
			{sidebar && (
				<Drawer open={open} onClose={close} title={sidebarTitle} side="left" width="max-w-xs" padded={false}>
					{/* fill the drawer: the sidebar's own fixed width and right border would leave a stray line */}
					<div className="flex min-h-0 flex-1 flex-col [&>nav]:min-h-0 [&>nav]:w-full [&>nav]:flex-1 [&>nav]:border-r-0">
						{typeof sidebar === 'function' ? sidebar(close, { inDrawer: true, collapsed: false }) : sidebar}
					</div>
				</Drawer>
			)}
		</div>
	)
}

export { AppShell }
export default AppShell
