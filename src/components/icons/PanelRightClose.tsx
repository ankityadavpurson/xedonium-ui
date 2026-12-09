import type { IconProps } from '../../types'

const PanelRightCloseIcon = ({ className }: IconProps) => (
	<svg
		aria-hidden="true"
		focusable="false"
		className={className ?? 'h-4 w-4'}
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		strokeWidth={2}
		strokeLinecap="square"
		strokeLinejoin="miter"
		strokeMiterlimit={10}
	>
		<rect x="3" y="3" width="18" height="18" />
		<path d="M15 3v18" />
		<path d="m8 9 3 3-3 3" />
	</svg>
)

export { PanelRightCloseIcon }
export default PanelRightCloseIcon
