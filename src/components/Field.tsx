import { useId, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import HelperText from './HelperText'
import Label from './Label'

export interface FieldProps extends Omit<ComponentPropsWithoutRef<'input'>, 'onChange' | 'value'> {
	label: ReactNode
	value?: string | number
	/** Receives the value string. */
	onChange: (value: string) => void
	error?: ReactNode
	/** Hint shown under the field while there is no `error`; linked with `aria-describedby`. */
	helperText?: ReactNode
	/** Sets the native `required` and `aria-required` (default false). */
	required?: boolean
}

const Field = ({
	label,
	value,
	onChange,
	placeholder,
	error,
	helperText,
	type = 'text',
	autoComplete = 'off',
	required = false,
	id: ownId,
	className = '',
	...inputProps
}: FieldProps) => {
	const generatedId = useId()
	const id = ownId ?? generatedId
	const errorId = `${id}-error`
	const helperId = `${id}-helper`

	return (
		<div className="flex flex-col gap-1">
			<Label htmlFor={id}>{label}</Label>
			<input
				id={id}
				type={type}
				autoComplete={autoComplete}
				required={required}
				aria-required={required}
				aria-invalid={!!error}
				aria-describedby={error ? errorId : helperText ? helperId : undefined}
				className={`bg-app-bg border px-3 py-2 text-sm text-app-text placeholder:text-app-muted outline-none transition focus:ring-2 focus:ring-app-strong focus:border-app-strong ${
					error ? 'border-status-danger' : 'border-app-border'
				} ${className}`}
				placeholder={placeholder}
				value={value}
				onChange={e => onChange(e.target.value)}
				{...inputProps}
			/>
			{error && (
				<span id={errorId} className="text-xs text-status-danger-text">
					{error}
				</span>
			)}
			{!error && helperText && <HelperText id={helperId}>{helperText}</HelperText>}
		</div>
	)
}

export { Field }
export default Field
