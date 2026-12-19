import { focusField } from './focusClass'

// Shared control styling for Input and Select
const inputClass = (invalid = false) =>
	`w-full bg-app-bg border px-3 py-2 text-sm text-app-text placeholder:text-app-muted transition ${focusField} disabled:cursor-not-allowed disabled:opacity-50 ${
		invalid ? 'border-status-danger' : 'border-app-border'
	}`

export default inputClass
