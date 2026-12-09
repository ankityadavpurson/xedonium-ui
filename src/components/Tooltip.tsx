import {
	cloneElement,
	useEffect,
	useId,
	useRef,
	useState,
	type ElementType,
	type FocusEvent,
	type MouseEvent,
	type ReactElement,
} from 'react'
import { createPortal } from 'react-dom'
import { computePosition } from '../utils/position'
import portalTarget from '../utils/portalTarget'
import useIsomorphicLayoutEffect from '../utils/useIsomorphicLayoutEffect'
import type { Placement } from '../types'

export interface TooltipProps {
	text?: string
	children: ReactElement<{ 'aria-label'?: string; 'aria-describedby'?: string }>
	placement?: Placement
	/** Wrapper element; use `g` to put a tooltip on SVG shapes. */
	as?: ElementType
	/** Place the tooltip at the mouse instead of beside the trigger. */
	followPointer?: boolean
	/** Styles the wrapper. */
	className?: string
	/** Show only when some text inside the trigger is cut off (ellipsis), e.g. a truncated label. */
	onlyIfTruncated?: boolean
	/** Stretch the wrapper and the trigger to the full width, e.g. for sidebar rows or full-width buttons. */
	fullWidth?: boolean
}

// A display utility in `className` (flex, block, ...) replaces the wrapper's default inline-flex
const hasDisplay = (className: string) =>
	className
		.split(/\s+/)
		.some(token => /^(block|inline|inline-block|flex|inline-flex|grid|inline-grid|contents|hidden)$/.test(token))

const GAP = 6 // px between trigger and tooltip

// Replaces the native `title` attribute. Shows `text` next to the child on hover or keyboard focus
// (:focus-visible, so focus restored after a mouse-closed dialog doesn't reopen it).
// Rendered into <body> with fixed positioning so dialogs and scroll containers can't clip it;
// `placement` is top | bottom | left | right | auto (default bottom), optionally with -start / -end; the tooltip
// flips to the opposite side when there is no room and always stays inside the viewport.
// Hover is tracked on the wrapper, so it also works for disabled buttons.
// `className` styles the wrapper (e.g. to position it where the bare button used to sit); a display utility such as
// `flex` or `block` in it replaces the default `inline-flex`.
// `as` changes the wrapper element: use `as="g"` to put a tooltip on SVG shapes (a span is not valid inside <svg>).
// `onlyIfTruncated` shows the tip only when the text inside is cut off (the visible label is already the name).
// `followPointer` places the tooltip at the mouse instead of beside the trigger, for big shapes such as pie slices.
// `fullWidth` makes the wrapper a full-width grid, so the trigger stretches too (a sidebar row, a full-width button).
// The open tip has role="tooltip" (tests can find it with getByRole('tooltip')); the wrapper carries the text in
// `data-xd-tooltip`, which `getTooltipText` from `xedonium/testing` reads without hovering.
const Tooltip = ({
	text,
	children,
	placement = 'bottom',
	as: Wrapper = 'span',
	followPointer = false,
	className = '',
	onlyIfTruncated = false,
	fullWidth = false,
}: TooltipProps) => {
	const id = useId()
	const triggerRef = useRef<Element>(null)
	const tipRef = useRef<HTMLDivElement>(null)
	const [open, setOpen] = useState(false)
	const [position, setPosition] = useState<{ top: number; left: number } | null>(null)
	const [pointer, setPointer] = useState<{ x: number; y: number } | null>(null)

	// `onlyIfTruncated`: skip unless something inside the trigger overflows its box
	const isTruncated = () =>
		[triggerRef.current, ...(triggerRef.current?.querySelectorAll('*') ?? [])].some(
			el => !!el && el.scrollWidth > el.clientWidth
		)
	const show = () => {
		if (onlyIfTruncated && !isTruncated()) return
		setOpen(true)
	}
	const hide = () => {
		setOpen(false)
		setPosition(null)
	}

	useIsomorphicLayoutEffect(() => {
		if (!open || !triggerRef.current || !tipRef.current) return
		const trigger =
			followPointer && pointer
				? ({
						left: pointer.x,
						top: pointer.y,
						right: pointer.x,
						bottom: pointer.y,
						width: 0,
						height: 0,
					} as DOMRect)
				: triggerRef.current.getBoundingClientRect()
		const tip = tipRef.current.getBoundingClientRect()
		const { top, left } = computePosition(trigger, tip, { placement, gap: GAP })
		setPosition({ top, left })
	}, [open, text, placement, followPointer, pointer])

	// Dismissible (Escape) and never left floating after the page moves
	useEffect(() => {
		if (!open) return undefined
		const onKeyDown = (event: KeyboardEvent) => event.key === 'Escape' && hide()
		window.addEventListener('keydown', onKeyDown)
		window.addEventListener('scroll', hide, true)
		window.addEventListener('resize', hide)
		return () => {
			window.removeEventListener('keydown', onKeyDown)
			window.removeEventListener('scroll', hide, true)
			window.removeEventListener('resize', hide)
		}
	}, [open])

	if (!text) return children

	// Icon buttons already carry the same text as aria-label; don't make screen readers say it twice
	// (an SVG wrapper cannot hold the hidden description either, so only the default span does it)
	const describe = Wrapper === 'span' && !onlyIfTruncated && children.props['aria-label'] !== text

	const track = (event: MouseEvent) => followPointer && setPointer({ x: event.clientX, y: event.clientY })

	return (
		<Wrapper
			ref={triggerRef}
			data-xd-tooltip={text}
			// A disabled child ignores the pointer so hover always lands on the wrapper (some browsers
			// don't fire mouse events for disabled elements); the wrapper keeps the not-allowed cursor
			className={
				Wrapper === 'span'
					? `${hasDisplay(className) ? '' : fullWidth ? 'grid' : 'inline-flex'} ${fullWidth ? 'w-full' : ''} [&>:disabled]:pointer-events-none has-[>:disabled]:cursor-not-allowed ${className}`
					: `${fullWidth ? 'w-full' : ''} ${className}`.trim() || undefined
			}
			onMouseEnter={(event: MouseEvent) => {
				track(event)
				show()
			}}
			onMouseMove={followPointer ? track : undefined}
			onMouseLeave={hide}
			onFocus={(event: FocusEvent) => (event.target as Element).matches(':focus-visible') && show()}
			onBlur={hide}
			onPointerDown={hide}
		>
			{describe ? cloneElement(children, { 'aria-describedby': id }) : children}
			{describe && (
				<span id={id} hidden>
					{text}
				</span>
			)}
			{open &&
				createPortal(
					<div
						ref={tipRef}
						role="tooltip"
						id={`${id}-tip`}
						style={{ top: position?.top ?? 0, left: position?.left ?? 0, visibility: position ? 'visible' : 'hidden' }}
						className="pointer-events-none fixed z-[var(--xd-z-tooltip,100)] w-max max-w-[16rem] border [overflow-wrap:anywhere] border-app-border bg-app-card px-2.5 py-1.5 text-xs normal-case tracking-normal text-app-text shadow-xl"
					>
						{text}
					</div>,
					portalTarget()
				)}
		</Wrapper>
	)
}

export { Tooltip }
export default Tooltip
