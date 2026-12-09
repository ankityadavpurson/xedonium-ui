// Compile-time checks, run by `yarn typecheck` (not by vitest): the published prop types accept what they should and
// reject what they should. Every `@ts-expect-error` below fails the typecheck if the line starts to compile.
import {
	Accordion,
	AppShell,
	Button,
	ButtonGroup,
	ConfirmDialog,
	DataGrid,
	FileExplorer,
	Loader,
	LogViewer,
	Markdown,
	Modal,
	NestedTable,
	NetworkConnection,
	PipelineGraph,
	PasswordStrengthInfo,
	Select,
	Sidebar,
	Toast,
	useDebouncedValue,
	useNetworkStatus,
	useScrollProgress,
	BackToTop,
	RichTextEditor,
	ScrollProgress,
	useUnsavedChanges,
	useTimedToast,
} from '../src'
import type { AccordionProps, LoaderProps, SelectOption } from '../src'

const options: SelectOption[] = [{ value: 'a', label: 'A' }]

export const valid = (
	<>
		<Accordion items={[{ key: 'a', title: 'A' }]} gap="md" multiple />
		<Loader variant="spinner" size="sm" icon="🚀" iconMotion="bounce" />
		<Select value="a" onChange={value => value.toUpperCase()} options={options} variant="flat" />
		<PipelineGraph
			nodes={[
				{ id: 'a', label: 'a', status: 'success', duration: '3s' },
				{
					id: 'b',
					label: <b>b</b>,
					status: 'running',
					needs: ['a'],
					description: 'd',
					icon: <i />,
					trailing: 'x',
					ariaLabel: 'B',
					disabled: true,
				},
			]}
			onNodeClick={node => node.id.toUpperCase()}
			selectedId="a"
			renderNode={(node, { selected }) => `${node.id}${selected}`}
			nodeWidth={160}
			gapY={12}
		/>
		<Markdown linkProp="to" openLinksInNewTab headingIds={false}>
			{'# Title'}
		</Markdown>
		<ButtonGroup orientation="vertical" aria-label="Zoom" attached={false} />
		<NestedTable<{ id: string; name: string }>
			columns={[{ key: 'name', header: 'Name', render: row => row.name }]}
			rows={[{ id: 'a', name: 'A', children: [{ id: 'b', name: 'B' }] }]}
			renderDetails={row => row.name}
			expandPosition="end"
		/>
		<PasswordStrengthInfo password="x" rules={[{ label: 'Long', test: p => p.length > 8, required: false }]} />
		<LogViewer
			logs={[{ id: 1, level: 'warn', message: 'm', timestamp: new Date(), data: { a: 1 } }]}
			appearance="dark"
		/>
		<FileExplorer
			nodes={[{ id: 'a', name: 'a', type: 'folder', children: [] }]}
			view="list"
			onPathChange={path => path.join('/')}
		/>
		<NetworkConnection variant="banner" probeUrl="/ping" onStatusChange={status => status.toUpperCase()} />
		<Modal open onClose={() => {}} fullScreenToggle defaultFullScreen />
		<Modal open onClose={() => {}} stackFooterBelow="sm" />
		<AppShell
			drawerBelow="xl"
			sidebarCollapsedBelow="2xl"
			defaultSidebarCollapsed
			sidebarCollapsedStorageKey="minion-hq-sidebar"
			onSidebarCollapsedChange={collapsed => void collapsed}
			sidebar={(close, { collapsed, setCollapsed }) => (
				<Sidebar items={[]} collapsed={collapsed} onCollapsedChange={setCollapsed} collapsedHeader="M" />
			)}
		/>
		{/* @ts-expect-error the drawer is never shown from 2xl only */}
		<AppShell drawerBelow="2xl" />
		{/* @ts-expect-error the icon rail cannot end below the smallest drawer breakpoint */}
		<AppShell sidebarCollapsedBelow="sm" />
		<ConfirmDialog
			open
			onClose={() => {}}
			onConfirm={() => {}}
			confirmButtonProps={{ 'aria-label': 'Give Kevin a banana', 'data-testid': 'ok', className: 'x', tooltip: 'Hi' }}
			cancelButtonProps={{ 'aria-label': 'Keep the bananas' }}
			secondaryAction={{
				label: 'Delete read',
				onClick: () => {},
				variant: 'warning',
				busy: false,
				'data-testid': 'read',
			}}
			busyIcon={null}
			stackFooterBelow={false}
		/>
		{/* @ts-expect-error the confirm handler is onConfirm, not a button prop */}
		<ConfirmDialog open onClose={() => {}} onConfirm={() => {}} confirmButtonProps={{ onClick: () => {} }} />
		{/* @ts-expect-error a secondary action needs a label */}
		<ConfirmDialog open onClose={() => {}} onConfirm={() => {}} secondaryAction={{ onClick: () => {} }} />
		<Button variant="danger" tooltip="Hi" tooltipPlacement="top-end" onClick={() => {}} />
		<Toast position="top-center" toasts={[{ msg: 'Saved', type: 'success' }]} />
		<DataGrid<{ id: number; name: string }>
			rows={[{ id: 1, name: 'Ada' }]}
			columns={[{ key: 'name', header: 'Name', render: row => row.name.toUpperCase() }]}
		/>
	</>
)

export const props: [AccordionProps['gap'], LoaderProps['variant']] = ['lg', 'card']

export const invalid = (
	<>
		{/* @ts-expect-error gap is one of none | sm | md | lg */}
		<Accordion items={[]} gap="huge" />
		{/* @ts-expect-error variant is a fixed list */}
		<Loader variant="rainbow" />
		{/* @ts-expect-error status must be one of the known states */}
		<PipelineGraph nodes={[{ id: 'a', label: 'a', status: 'done' }]} />
		{/* @ts-expect-error openLinksInNewTab is a boolean */}
		<Markdown openLinksInNewTab="yes" />
		{/* @ts-expect-error a log level is one of four */}
		<LogViewer logs={[{ id: 1, level: 'fatal', message: 'm' }]} />
		{/* @ts-expect-error a status is one of four */}
		<NetworkConnection status="offline" />
		{/* @ts-expect-error a node is a file or a folder */}
		<FileExplorer nodes={[{ id: 'a', name: 'a', type: 'directory' }]} />
		{/* @ts-expect-error orientation is horizontal or vertical */}
		<ButtonGroup orientation="diagonal" />
		{/* @ts-expect-error items is required */}
		<Accordion />
		{/* @ts-expect-error unknown position */}
		<Toast position="somewhere" />
		{/* @ts-expect-error Select options need a value */}
		<Select options={[{ label: 'No value' }]} />
	</>
)

export const useIt = () => {
	const { showToast, hideToast } = useTimedToast(2000, { max: 3 })
	const id = showToast('Done', 'warning', { actions: [{ label: 'Undo', onClick: () => {} }] })
	hideToast(id)
	// @ts-expect-error not a toast type
	showToast('Done', 'purple')
}

export const hooks = () => {
	const text: string = useDebouncedValue('a', 200, { leading: true, maxWait: 1000 })
	const { status, check } = useNetworkStatus({ probeUrl: '/ping', interval: 5000 })
	// @ts-expect-error the status is a fixed list
	const bad: 'connected' = status
	return [text, check, bad]
}

export const UnsavedChangesCheck = () => {
	const { blocked, proceed, stay } = useUnsavedChanges({ when: true, links: false })
	const ok: boolean = blocked
	void ok
	proceed()
	stay()
	// @ts-expect-error `when` is required
	useUnsavedChanges({})
	return null
}

export const ScrollChecks = () => {
	const { progress, scrollTop, scrollable } = useScrollProgress()
	const total: number = progress + scrollTop
	void total
	void scrollable
	return (
		<>
			<BackToTop threshold={200} position="bottom-left" showProgress />
			<ScrollProgress variant="button" edge="top" thickness={3} />
			{/* @ts-expect-error unknown variant */}
			<ScrollProgress variant="ring" />
			{/* @ts-expect-error threshold is a number */}
			<BackToTop threshold="200" />
		</>
	)
}

export const RichTextChecks = () => {
	const onChange = (value: string) => void value
	return (
		<>
			<RichTextEditor
				value="<p>a</p>"
				onChange={onChange}
				format="markdown"
				toolbar={['bold', '|', 'link']}
				minHeight={120}
			/>
			<RichTextEditor defaultValue="" toolbar={false} onImageUpload={async (file: File) => file.name} />
			{/* @ts-expect-error unknown format */}
			<RichTextEditor format="docx" />
			{/* @ts-expect-error unknown toolbar item */}
			<RichTextEditor toolbar={['sparkles']} />
			{/* @ts-expect-error onChange receives the value, not an event */}
			<RichTextEditor onChange={(value: number) => void value} />
		</>
	)
}

// PR 5 (#141): LinkProvider, Tooltip fullWidth and the testing helpers
import { Tooltip, LinkProvider, useLinkComponent } from '../src/index'
import { findDialogButton, getDialogButton, getTooltipText, queryOpenDialog } from '../src/testing'

const RouterLink = ({ to, children }: { to: string; children?: React.ReactNode }) => <a href={to}>{children}</a>

export const AppSetupChecks = () => {
	const { linkComponent: Link, linkProp } = useLinkComponent()
	const button: HTMLElement = getDialogButton('Delete', { dialog: document.body, role: { hidden: true } })
	const pending: Promise<HTMLElement> = findDialogButton(/delete/i, {}, { timeout: 500 })
	const text: string | null = getTooltipText(button)
	const dialog: HTMLElement | null = queryOpenDialog()
	void [pending, text, dialog]
	return (
		<LinkProvider linkComponent={RouterLink} linkProp="to">
			<Link {...{ [linkProp]: '/lair' }}>Lair</Link>
			<Tooltip text="Kevin" fullWidth>
				<button>Row</button>
			</Tooltip>
			{/* @ts-expect-error linkProp is a prop name */}
			<LinkProvider linkProp={1} />
		</LinkProvider>
	)
}
