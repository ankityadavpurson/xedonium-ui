/** @type {import('tailwindcss').Config} */
export default {
	// follow the app's theme toggle rather than the OS setting
	darkMode: ['selector', '[data-theme="dark"]'],
	theme: {
		extend: {
			colors: {
				'app-bg': 'rgb(var(--color-app-bg) / <alpha-value>)',
				'app-card': 'rgb(var(--color-app-card) / <alpha-value>)',
				'app-border': 'rgb(var(--color-app-border) / <alpha-value>)',
				'app-text': 'rgb(var(--color-app-text) / <alpha-value>)',
				'app-muted': 'rgb(var(--color-app-muted) / <alpha-value>)',
				'app-soft': 'rgb(var(--color-app-soft) / <alpha-value>)',
				'app-strong': 'rgb(var(--color-app-strong) / <alpha-value>)',
				'app-primary': 'rgb(var(--color-app-primary) / <alpha-value>)',
				'app-primary-hover': 'rgb(var(--color-app-primary-hover) / <alpha-value>)',
				'app-primary-text': 'rgb(var(--color-app-primary-text) / <alpha-value>)',
				'app-tint': 'rgb(var(--color-app-tint) / <alpha-value>)',
				'app-link': 'rgb(var(--color-app-link) / <alpha-value>)',
				'app-link-hover': 'rgb(var(--color-app-link-hover) / <alpha-value>)',
				...Object.fromEntries(
					['success', 'warning', 'danger', 'info'].flatMap(tone =>
						['', '-text', '-solid', '-solid-text'].map(part => [
							`status-${tone}${part}`,
							`rgb(var(--color-status-${tone}${part}) / <alpha-value>)`,
						])
					)
				),
			},
			keyframes: {
				'fade-up': {
					'0%': { opacity: '0', transform: 'translateY(6px)' },
					'100%': { opacity: '1', transform: 'translateY(0)' },
				},
				indeterminate: {
					'0%': { transform: 'translateX(-100%)' },
					'100%': { transform: 'translateX(250%)' },
				},
			},
			animation: {
				'fade-up': 'fade-up 0.5s ease-out both',
				indeterminate: 'indeterminate 1.4s ease-in-out infinite',
			},
		},
	},
}
