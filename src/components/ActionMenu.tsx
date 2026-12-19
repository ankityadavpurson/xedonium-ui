import { useEffect, useId, useRef, useState, type ElementType, type KeyboardEvent, type ReactNode } from 'react'
import type { Placement } from '../types'
import useDismissable from '../hooks/useDismissable'
import triggerLabel from '../utils/triggerLabel'
import Button from './Button'
import FloatingPanel from './FloatingPanel'
import { ABSOLUTE, ItemBody, MenuGroup, groupItems, isExternalLink } from './menuItemParts'
import type { ButtonVariant } from './buttonClass'
import { useLinkComponent } from './LinkProvider'

export interface ActionMenuItem {
	key: string
	label?: ReactNode
	/** Makes the item a group: its label is the heading and these are the items under it. Not an item itself. */
	items?: ActionMenuItem[]
	/** A group label instead of an item: the items after it, up to the next heading, are grouped under it. Not focusable and not counted as an item by screen readers. */
	heading?: ReactNode
	/** A decorative icon before the label (hidden from screen readers). */
	icon?: ReactNode
	description?: ReactNode
	badge?: ReactNode
	tone?: 'default' | 'warning' | 'danger'
	disabled?: boolean
	/** Marks an item that opens a dialog (`aria-haspopup`). */
	hasDialog?: boolean
	/** Makes the item a link (`<a href>`, or your `linkComponent`) instead of a button; `onClick` is then optional. */
	href?: string
	/** For link items: where to open it, e.g. `_blank` (which also adds `rel="noopener noreferrer"`). */
	target?: string
	/** Shows the external-link arrow. By default a link is external when it has `target="_blank"` or an absolute `http(s)://` address. */
	external?: boolean
	onClick?: () => void
}

export interface ActionMenuProps {
	/** Accessible name of the menu, and of the trigger unless it shows other text of its own. */
	label?: string
	/** Content of the trigger button. */
	trigger: ReactNode
	variant?: ButtonVariant
	items: ActionMenuItem[]
	placement?: Placement
	/** Swap in a router link for items with an `href`, e.g. `linkComponent={Link} linkProp="to"` (as in Breadcrumb). */
	linkComponent?: ElementType
	linkProp?: string
	className?: string
}

const TONES: Record<'default' | 'warning' | 'danger', string> = {
	default: 'text-app-text hover:bg-app-bg focus-visible:bg-app-bg',
	warning: 'text-status-warning-text hover:bg-status-warning/10 focus-visible:bg-status-warning/10',
	danger: 'text-status-danger-text hover:bg-status-danger/10 focus-visible:bg-status-danger/10',
}

// Drawn inside the item: the panel's overflow-hidden would clip an outline around it
const FOCUS =
	'focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-app-strong'

/**
 * Dropdown of page actions. Closes on outside click and Escape (focus returns to the trigger).
 * The menu is portalled to <body>, so scroll containers and overflow: hidden ancestors can't clip it.
 * items: [{ key, label, icon?, description?, badge?, tone?, disabled?, hasDialog?, href?, onClick? }]
 * Opening the menu focuses its first item; Arrow Up / Down, Home and End move between items, Enter or Space chooses, and Tab closes it.
 * A link to another site (`target="_blank"` or an absolute http(s) address, or `external`) shows an arrow.
 * An item with an `href` is a real link (middle-click, "copy link address", announced as a link) that also closes the menu; `linkComponent` / `linkProp` swap in a router link for site paths (absolute URLs stay plain anchors).
 * `tone` is `default`, `warning` or `danger` (red text and icon, for destructive items such as Delete).
 * `trigger` is the button content; `variant` styles the trigger (e.g. 'warning' to flag pending work).
 * `placement` is where the menu opens (default "bottom-start"; e.g. "bottom-end", "top-start"). It flips above or to the other edge when there is no room, and re-adjusts on scroll and resize.
 */
const ActionMenu = ({
	label,
	trigger,
	variant = 'secondary',
	items,
	placement = 'bottom-start',
	linkComponent: ownLinkComponent,
	linkProp: ownLinkProp,
	className = '',
}: ActionMenuProps) => {
	const { linkComponent: Link, linkProp } = useLinkComponent(ownLinkComponent, ownLinkProp)
	const [open, setOpen] = useState(false)
	const rootRef = useRef<HTMLDivElement>(null)
	const panelRef = useRef<HTMLDivElement>(null)
	const menuId = useId()
	const idPrefix = useId()

	useDismissable(open, [rootRef, panelRef], reason => {
		setOpen(false)
		if (reason === 'escape') rootRef.current?.querySelector('button')?.focus()
	})

	const enabledItems = () =>
		Array.from(
			panelRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]:not(:disabled):not([aria-disabled="true"])') ??
				[]
		)

	// The panel is portalled to <body>, so Tab from the trigger would not reach it: move focus in when it opens
	useEffect(() => {
		if (open) enabledItems()[0]?.focus({ preventScroll: true })
	}, [open])

	const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
		const list = enabledItems()
		const index = list.indexOf(document.activeElement as HTMLElement)
		const focusAt = (i: number) => list[(i + list.length) % list.length]?.focus({ preventScroll: true })
		switch (event.key) {
			case 'ArrowDown':
				focusAt(index + 1)
				break
			case 'ArrowUp':
				focusAt(index < 0 ? list.length - 1 : index - 1)
				break
			case 'Home':
				focusAt(0)
				break
			case 'End':
				focusAt(list.length - 1)
				break
			case ' ':
				// buttons choose on Space natively; links only on Enter
				if (document.activeElement instanceof HTMLAnchorElement) document.activeElement.click()
				break
			case 'Tab':
				// leave the menu: the trigger takes focus, so the Tab moves on from there
				setOpen(false)
				rootRef.current?.querySelector('button')?.focus()
				return
			default:
				return
		}
		event.preventDefault()
	}

	const renderItem = (item: ActionMenuItem) => {
		const content = (
			<ItemBody
				icon={item.icon}
				label={item.label}
				description={item.description}
				badge={item.badge}
				external={isExternalLink(item)}
				look="actions"
			/>
		)
		const itemClass = `flex w-full items-center gap-2 border-b border-app-border bg-app-card px-3 py-2.5 text-left outline-none transition last:border-b-0 ${FOCUS} ${TONES[item.tone || 'default']}`
		if (item.href === undefined) {
			return (
				<button
					key={item.key}
					type="button"
					role="menuitem"
					disabled={item.disabled}
					aria-haspopup={item.hasDialog ? 'dialog' : undefined}
					onClick={() => run(item)}
					className={`${itemClass} disabled:cursor-not-allowed disabled:opacity-50`}
				>
					{content}
				</button>
			)
		}
		// A disabled link has nowhere to go: a plain <a> without an href keeps the layout and is skipped by Tab
		if (item.disabled) {
			return (
				<a key={item.key} role="menuitem" aria-disabled="true" className={`${itemClass} cursor-not-allowed opacity-50`}>
					{content}
				</a>
			)
		}
		// Only site paths go through the router link; other sites and mailto: / tel: stay plain anchors
		const plain = ABSOLUTE.test(item.href)
		const Anchor = plain ? 'a' : Link
		return (
			<Anchor
				key={item.key}
				{...{ [plain ? 'href' : linkProp]: item.href }}
				target={item.target}
				rel={item.target === '_blank' ? 'noopener noreferrer' : undefined}
				role="menuitem"
				onClick={() => run(item)}
				className={itemClass}
			>
				{content}
			</Anchor>
		)
	}

	const run = (item: ActionMenuItem) => {
		setOpen(false)
		item.onClick?.()
	}

	const renderList = (list: ActionMenuItem[]): ReactNode =>
		groupItems(list).map(group => {
			if (group.kind === 'divider') return null
			const rows = group.nested ? renderList(group.items) : group.items.map(renderItem)
			return group.title != null ? (
				<MenuGroup key={group.key} heading={group.title} id={`${idPrefix}-${group.key}`} look="actions">
					{rows}
				</MenuGroup>
			) : (
				rows
			)
		})

	return (
		<div ref={rootRef} className={`relative inline-block ${className}`}>
			<Button
				onClick={() => setOpen(prev => !prev)}
				variant={variant}
				aria-label={triggerLabel(trigger, label)}
				aria-haspopup="menu"
				aria-expanded={open}
				aria-controls={open ? menuId : undefined}
			>
				{trigger}
			</Button>

			<FloatingPanel
				open={open}
				anchorRef={rootRef}
				panelRef={panelRef}
				placement={placement}
				id={menuId}
				role="menu"
				onKeyDown={handleKeyDown}
				aria-label={label}
				className="w-60 max-w-[calc(100vw-1rem)] overflow-hidden border border-app-border bg-app-card shadow-lg"
			>
				{renderList(items)}
			</FloatingPanel>
		</div>
	)
}

export { ActionMenu }
export default ActionMenu
