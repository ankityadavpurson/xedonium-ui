import { focusEdge, focusInset } from './focusClass'

// Shared styling for Button and ButtonLink
export type ButtonVariant = 'default' | 'secondary' | 'flat' | 'danger' | 'success' | 'warning'

const variantClasses: Record<ButtonVariant, string> = {
	default: `bg-app-primary text-app-primary-text border border-app-primary hover:bg-app-primary-hover hover:border-app-primary-hover ${focusInset}`,
	secondary: 'bg-app-bg text-app-text border border-app-border hover:border-app-strong hover:text-app-text',
	flat: 'bg-transparent text-app-text border border-transparent hover:bg-app-card hover:border-app-border',
	danger: 'bg-status-danger/10 text-status-danger-text border border-status-danger/30 hover:bg-status-danger/20',
	success: `bg-emerald-700 text-white border border-emerald-700 hover:bg-emerald-800 hover:border-emerald-800 dark:bg-emerald-500 dark:text-black dark:border-emerald-500 dark:hover:bg-emerald-400 dark:hover:border-emerald-400 ${focusInset}`,
	warning: `bg-amber-400 text-black border border-amber-400 hover:bg-amber-300 hover:border-amber-300 ${focusInset}`,
}

const buttonClass = (variant: ButtonVariant = 'default', className = '') =>
	`inline-flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-widest ${variantClasses[variant]} px-3 py-2 transition ${focusEdge} disabled:cursor-not-allowed disabled:opacity-50 ${className}`

export default buttonClass
