import { focusEdge, focusInset } from './focusClass'

// Borderless icon button used in the Home toolbar; `active` marks a pressed toggle
const toolbarButtonClass = (active: boolean) =>
	`flex h-9 w-9 items-center justify-center border transition hover:bg-app-card/80 ${focusEdge} ${
		active ? `border-app-strong bg-app-card/80 ${focusInset}` : 'border-transparent hover:border-app-border'
	}`

export default toolbarButtonClass
