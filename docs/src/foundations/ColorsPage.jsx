import { Table } from 'xedonium'
import { Code } from '../components/Markdown'
import Markdown from '../components/Markdown'
import CodeBlock from '../components/CodeBlock'
import Page, { H2 } from '../views/Page'

const TOKENS = [
	['app-bg', 'Surface', 'Page background, input fill'],
	['app-card', 'Surface', 'Cards, dialogs, menus, the sidebar'],
	['app-border', 'Line', 'Borders and dividers'],
	['app-text', 'Text', 'Body text'],
	['app-muted', 'Text', 'Secondary text, labels, placeholders'],
	[
		'app-soft',
		'Text',
		'Dialog titles, emphasis, some icons. A text colour, not a surface: use `app-tint` for highlights',
	],
	['app-strong', 'Text, fill', 'The selected item, badges, the default primary action'],
	['app-primary', 'Fill', 'Primary Button and ButtonLink, focus ring (default: `app-strong`)'],
	['app-primary-hover', 'Fill', 'Primary button on hover (default: `app-text`)'],
	['app-primary-text', 'Text', 'Text on a primary button (default: `app-bg`)'],
	[
		'app-tint',
		'Surface',
		'Faint highlight at 10-20% opacity: selected rows, a date range, a drop target (default: `app-soft`)',
	],
	['app-link', 'Text', 'Links in Markdown and RichTextEditor content (default: `app-text`)'],
	['app-link-hover', 'Text', 'Those links on hover (default: `app-strong`)'],
]

// Whole class names, so Tailwind finds them
const TONES = {
	success: [
		'border-status-success/40 bg-status-success/10 text-status-success-text',
		'bg-status-success-solid text-status-success-solid-text',
	],
	warning: [
		'border-status-warning/40 bg-status-warning/10 text-status-warning-text',
		'bg-status-warning-solid text-status-warning-solid-text',
	],
	danger: [
		'border-status-danger/40 bg-status-danger/10 text-status-danger-text',
		'bg-status-danger-solid text-status-danger-solid-text',
	],
	info: [
		'border-status-info/40 bg-status-info/10 text-status-info-text',
		'bg-status-info-solid text-status-info-solid-text',
	],
}
const STATUS_PARTS = [
	['', 'Tints and borders, at low opacity (`bg-status-danger/10`), and dots'],
	['-text', 'Text on the page, a card or the tint: field errors, Alert, StatCard trends, danger menu items'],
	['-solid', 'A filled background: Badge, filled Chip, Toast, solid Alert'],
	['-solid-text', 'Text on that fill'],
]

const swatch = name => (
	<div key={name} className="flex flex-col gap-1">
		<div className="h-12 border border-app-border" style={{ background: `rgb(var(--color-${name}))` }} />
		<Code>{name}</Code>
	</div>
)

const ColorsPage = () => (
	<Page title="Colors & tokens" subtitle="Semantic app-* and status-* colors">
		<Markdown>
			{
				'Colors are space-separated RGB channel variables, exposed to Tailwind as `app-*` and `status-*` colors so opacity modifiers work (`bg-app-strong/20`). They change with the theme. Override any of them on `:root`, and in `html[data-theme="dark"]` for a different dark value, after importing `xedonium/styles.css`.'
			}
		</Markdown>
		<div className="grid grid-cols-2 gap-3 sm:grid-cols-4">{TOKENS.map(([name]) => swatch(name))}</div>
		<Table
			caption="Color tokens"
			rowKey="name"
			columns={[
				{ key: 'name', header: 'Token', render: row => <Code>{row.name}</Code> },
				{ key: 'variable', header: 'CSS variable', render: row => <Code>--color-{row.name}</Code> },
				{ key: 'role', header: 'Role' },
				{ key: 'use', header: 'Use', render: row => <Markdown>{row.use}</Markdown> },
			]}
			rows={TOKENS.map(([name, role, use]) => ({ name, role, use }))}
		/>

		<H2>Status colors</H2>
		<Markdown>
			{
				'Each of `success`, `warning`, `danger` and `info` has four colors. The defaults meet WCAG AA contrast (4.5:1) for text on the page, on a card, on the tint and on the solid fill, in both themes; a test checks it. Buttons keep their own colors, and so do LogViewer, Rating and the chart palettes.'
			}
		</Markdown>
		<div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
			{Object.entries(TONES).map(([tone, [soft, solid]]) => (
				<div key={tone} className="flex flex-col gap-1">
					<div className={`border px-2 py-1 text-xs ${soft}`}>{tone} text</div>
					<div className={`px-2 py-1 text-xs ${solid}`}>{tone} solid</div>
				</div>
			))}
		</div>
		<Table
			caption="Status tokens, for each tone"
			rowKey="name"
			columns={[
				{ key: 'name', header: 'Token', render: row => <Code>{row.name}</Code> },
				{ key: 'use', header: 'Use', render: row => <Markdown>{row.use}</Markdown> },
			]}
			rows={STATUS_PARTS.map(([part, use]) => ({ name: `status-<tone>${part}`, use }))}
		/>
		<CodeBlock
			code={`/* A softer danger red for the whole app */
:root {
	--color-status-danger: 225 29 72;
	--color-status-danger-text: 190 18 60;
	--color-status-danger-solid: 190 18 60;
}
html[data-theme='dark'] {
	--color-status-danger-text: 251 113 133;
}`}
		/>
		<Markdown>
			{
				'Other tokens: `--xd-z-modal` (80), `--xd-z-popover` (85, menus, pickers, popovers), `--xd-z-toast` (90) and `--xd-z-tooltip` (100) control overlay stacking, and the preset adds the `fade-up` and `indeterminate` animations. `--xd-focus-width` (1px) sets how thick the line is that shows keyboard focus on every component, and `--color-app-primary` sets its colour.'
			}
		</Markdown>
	</Page>
)

export default ColorsPage
