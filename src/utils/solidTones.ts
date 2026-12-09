import type { Tone } from '../types'

/** Opaque background and text classes per tone, shared by `Toast` and the `solid` variant of `Alert`. */
const SOLID_TONES: Record<Tone, string> = {
	success: 'bg-status-success-solid text-status-success-solid-text',
	danger: 'bg-status-danger-solid text-status-danger-solid-text',
	warning: 'bg-status-warning-solid text-status-warning-solid-text',
	info: 'bg-status-info-solid text-status-info-solid-text',
}

export default SOLID_TONES
