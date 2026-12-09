import type { ReactNode } from 'react'
import Button, { type ButtonProps } from './Button'
import type { ButtonVariant } from './buttonClass'
import FanFavicon from './FanFavicon'
import Modal from './Modal'

// `data-*` keys are only allowed in JSX, not in an object literal of a props type, so they are listed here
type DataAttributes = { [key: `data-${string}`]: string | number | boolean | undefined }

/** Extra props for the confirm or cancel button (`aria-label`, `data-testid`, `className`, `tooltip`, ...). */
export type ConfirmDialogButtonProps = Omit<ButtonProps, 'onClick' | 'disabled' | 'children' | 'variant'> &
	DataAttributes

/** A third button between Cancel and Confirm, e.g. "Delete read" next to "Delete all". */
export interface ConfirmDialogSecondaryAction extends Omit<ButtonProps, 'onClick' | 'children'>, DataAttributes {
	label: ReactNode
	onClick: () => void
	/** Button style (default `secondary`). */
	variant?: ButtonVariant
	/** Set while this action is the one in flight (with `busy` on the dialog): the spinner moves to this button. */
	busy?: boolean
	/** Text of this button while it is busy (default `label`). */
	busyLabel?: ReactNode
}

export interface ConfirmDialogProps {
	open: boolean
	onClose: () => void
	onConfirm: () => void
	title?: ReactNode
	/** `danger` for destructive actions. */
	tone?: 'default' | 'danger'
	/** Shows a spinner on the confirm button and ignores Escape, backdrop and close. */
	busy?: boolean
	confirmLabel?: string
	busyLabel?: string
	/** Indicator shown next to the busy label (default the fan spinner); `null` shows the label alone. */
	busyIcon?: ReactNode
	/** Disables the confirm button, e.g. until the user types a phrase. */
	confirmDisabled?: boolean
	/** Style of the confirm button; defaults to `danger` for `tone="danger"`, otherwise `default`. */
	confirmVariant?: ButtonVariant
	/** Extra props for the confirm button. */
	confirmButtonProps?: ConfirmDialogButtonProps
	/** Extra props for the cancel button. */
	cancelButtonProps?: ConfirmDialogButtonProps
	/** A third button between Cancel and Confirm. */
	secondaryAction?: ConfirmDialogSecondaryAction
	/** A Tailwind `max-w-*` class for the dialog (default `max-w-md`). */
	maxWidth?: string
	/** Below this breakpoint the buttons stack full width with Confirm on top (default `sm`); `false` keeps one row. */
	stackFooterBelow?: 'sm' | 'md' | false
	cancelLabel?: string
	error?: ReactNode
	children?: ReactNode
}

const busyContent = (icon: ReactNode, label: ReactNode) => (
	<span className="flex items-center justify-center gap-1">
		{icon} {label}
	</span>
)

/**
 * Confirm / cancel dialog built on Modal. Shows a spinner on the confirm button while `busy`
 * (Escape, backdrop and close are ignored then). Use tone="danger" for destructive actions.
 * `confirmDisabled` disables the confirm button; `maxWidth` widens the dialog (a `max-w-*` class).
 * `secondaryAction` adds a third button; `confirmButtonProps` / `cancelButtonProps` pass props to the two buttons.
 */
const ConfirmDialog = ({
	open,
	onClose,
	onConfirm,
	title,
	tone = 'default',
	busy = false,
	confirmLabel = 'Confirm',
	busyLabel,
	busyIcon = <FanFavicon size={16} />,
	confirmDisabled = false,
	confirmVariant,
	confirmButtonProps,
	cancelButtonProps,
	secondaryAction,
	maxWidth = 'max-w-md',
	stackFooterBelow = 'sm',
	cancelLabel = 'Cancel',
	error,
	children,
}: ConfirmDialogProps) => {
	const {
		label: secondaryLabel,
		onClick: onSecondary,
		variant: secondaryVariant = 'secondary',
		busy: secondaryBusy = false,
		busyLabel: secondaryBusyLabel,
		disabled: secondaryDisabled = false,
		...secondaryProps
	} = secondaryAction ?? ({} as Partial<ConfirmDialogSecondaryAction>)
	// The spinner shows on the button whose action is in flight: the secondary one when it says so, else Confirm
	const secondaryInFlight = busy && Boolean(secondaryAction) && secondaryBusy
	const confirmInFlight = busy && !secondaryInFlight

	return (
		<Modal
			open={open}
			onClose={onClose}
			busy={busy}
			title={title}
			tone={tone}
			role={tone === 'danger' ? 'alertdialog' : 'dialog'}
			maxWidth={maxWidth}
			stackFooterBelow={stackFooterBelow || undefined}
			footer={
				<>
					<Button data-autofocus {...cancelButtonProps} onClick={onClose} disabled={busy} variant="secondary">
						{cancelLabel}
					</Button>
					{secondaryAction && (
						<Button
							{...secondaryProps}
							onClick={onSecondary}
							disabled={busy || secondaryDisabled}
							variant={secondaryVariant}
						>
							{secondaryInFlight ? busyContent(busyIcon, secondaryBusyLabel ?? secondaryLabel) : secondaryLabel}
						</Button>
					)}
					<Button
						{...confirmButtonProps}
						onClick={onConfirm}
						disabled={busy || confirmDisabled}
						variant={confirmVariant ?? (tone === 'danger' ? 'danger' : 'default')}
					>
						{confirmInFlight ? busyContent(busyIcon, busyLabel || confirmLabel) : confirmLabel}
					</Button>
				</>
			}
		>
			<div className="flex flex-col gap-3 px-6 py-5 text-sm text-app-text">
				{children}
				{error && (
					<p role="alert" className="text-red-700 dark:text-red-400">
						{error}
					</p>
				)}
			</div>
		</Modal>
	)
}

export { ConfirmDialog }
export default ConfirmDialog
