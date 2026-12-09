import { screen, waitFor, within, type ByRoleOptions, type waitForOptions } from '@testing-library/dom'

/**
 * Test helpers for apps that use Xedonium. Import them from `xedonium/testing` in tests only: they need
 * `@testing-library/dom` (already installed with `@testing-library/react`).
 */

type DialogOptions = {
	/** The dialog to search in. Default: the open dialog or alertdialog on top (the last one in the page). */
	dialog?: HTMLElement
	/** Other `getByRole` options, such as `hidden`. */
	role?: Omit<ByRoleOptions, 'name'>
}

const DIALOG_ROLES = ['dialog', 'alertdialog'] as const

/** The open `dialog` or `alertdialog` on top (Modal, Drawer, ConfirmDialog ...), or `null`. */
export const queryOpenDialog = (): HTMLElement | null => {
	const dialogs = DIALOG_ROLES.flatMap(role => screen.queryAllByRole(role))
	if (!dialogs.length) return null
	// Dialogs render into <body> in the order they open, so the one on top comes last
	return dialogs.reduce((top, dialog) =>
		top.compareDocumentPosition(dialog) & Node.DOCUMENT_POSITION_FOLLOWING ? dialog : top
	)
}

/** The open `dialog` or `alertdialog` on top. Throws when none is open. */
export const getOpenDialog = (): HTMLElement => {
	const dialog = queryOpenDialog()
	if (!dialog) throw new Error('getOpenDialog: no open dialog or alertdialog')
	return dialog
}

/** A button inside the open dialog, by its accessible name. Throws when there is none. */
export const getDialogButton = (name: string | RegExp, { dialog, role }: DialogOptions = {}): HTMLElement =>
	within(dialog ?? getOpenDialog()).getByRole('button', { ...role, name })

/** Like `getDialogButton`, but returns `null` when there is no dialog or no such button. */
export const queryDialogButton = (name: string | RegExp, { dialog, role }: DialogOptions = {}): HTMLElement | null => {
	const container = dialog ?? queryOpenDialog()
	return container ? within(container).queryByRole('button', { ...role, name }) : null
}

/** Waits for a dialog to open with that button in it, then returns the button. */
export const findDialogButton = (
	name: string | RegExp,
	options: DialogOptions = {},
	wait?: waitForOptions
): Promise<HTMLElement> => waitFor(() => getDialogButton(name, options), wait)

/**
 * The text of the Tooltip on `element` (the trigger, or anything inside it), without hovering. `null` when it has
 * no tooltip. To test the tip itself, hover the trigger and use `screen.getByRole('tooltip')`.
 */
export const getTooltipText = (element: Element): string | null =>
	element.closest('[data-xd-tooltip]')?.getAttribute('data-xd-tooltip') ?? null
