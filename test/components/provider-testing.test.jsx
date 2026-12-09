import { act, fireEvent, render, screen } from '@testing-library/react'
import { forwardRef, useState } from 'react'
import Breadcrumb from '../../src/components/Breadcrumb'
import ButtonLink from '../../src/components/ButtonLink'
import ConfirmDialog from '../../src/components/ConfirmDialog'
import Markdown from '../../src/components/Markdown'
import Menu from '../../src/components/Menu'
import Modal from '../../src/components/Modal'
import Navbar from '../../src/components/Navbar'
import Sidebar from '../../src/components/Sidebar'
import TextLink from '../../src/components/TextLink'
import Tooltip from '../../src/components/Tooltip'
import LinkProvider, { useLinkComponent } from '../../src/components/LinkProvider'
import {
	findDialogButton,
	getDialogButton,
	getOpenDialog,
	getTooltipText,
	queryDialogButton,
	queryOpenDialog,
} from '../../src/testing'

// A stand-in for react-router's Link: renders the `to` prop as href and marks itself
const RouterLink = forwardRef(function RouterLink({ to, ...props }, ref) {
	return <a ref={ref} href={to} data-router="" {...props} />
})
const OtherLink = forwardRef(function OtherLink({ href, ...props }, ref) {
	return <a ref={ref} href={href} data-other="" {...props} />
})

describe('LinkProvider', () => {
	it('sets the router link once for every component', () => {
		render(
			<LinkProvider linkComponent={RouterLink} linkProp="to">
				<ButtonLink href="/lair">Lair</ButtonLink>
				<TextLink href="/bananas">Bananas</TextLink>
				<Navbar links={[{ href: '/gru', label: 'Gru' }]} />
				<Sidebar items={[{ key: 'k', label: 'Kevin', href: '/kevin' }]} />
				<Breadcrumb items={[{ label: 'HQ', href: '/hq' }, { label: 'Vault' }]} />
				<Markdown>{'[Stuart](/stuart) and [the moon](https://example.com/moon)'}</Markdown>
			</LinkProvider>
		)
		for (const name of ['Lair', 'Bananas', 'Gru', 'Kevin', 'HQ', 'Stuart']) {
			const link = screen.getByRole('link', { name })
			expect(link, name).toHaveAttribute('data-router')
			expect(link.getAttribute('href'), name).toMatch(/^\//)
		}
		// Markdown keeps other sites as plain anchors
		expect(screen.getByRole('link', { name: 'the moon' })).not.toHaveAttribute('data-router')
	})

	it('reaches Menu items, and keeps absolute URLs plain', () => {
		render(
			<LinkProvider linkComponent={RouterLink} linkProp="to">
				<Menu
					label="Minions"
					defaultOpen
					items={[
						{ key: 'b', label: 'Bob', href: '/bob' },
						{ key: 'w', label: 'Website', href: 'https://example.com' },
					]}
				/>
			</LinkProvider>
		)
		expect(screen.getByRole('menuitem', { name: 'Bob' })).toHaveAttribute('data-router')
		expect(screen.getByRole('menuitem', { name: 'Website' })).not.toHaveAttribute('data-router')
	})

	it("lets a component's own props win, and a nested provider override only what it sets", () => {
		render(
			<LinkProvider linkComponent={RouterLink} linkProp="to">
				<ButtonLink href="/plain" linkComponent="a">
					Plain
				</ButtonLink>
				<LinkProvider linkComponent={OtherLink}>
					<TextLink href="/other">Other</TextLink>
				</LinkProvider>
				<LinkProvider>
					<TextLink href="/inherited">Inherited</TextLink>
				</LinkProvider>
			</LinkProvider>
		)
		const plain = screen.getByRole('link', { name: 'Plain' })
		expect(plain).toHaveAttribute('href', '/plain')
		expect(plain).not.toHaveAttribute('data-router')
		// a new component alone means `href`, not the outer `to`
		expect(screen.getByRole('link', { name: 'Other' })).toHaveAttribute('data-other')
		expect(screen.getByRole('link', { name: 'Other' })).toHaveAttribute('href', '/other')
		expect(screen.getByRole('link', { name: 'Inherited' })).toHaveAttribute('data-router')
	})

	it('falls back to <a href> without a provider, and exposes the setting to your own components', () => {
		const seen = []
		const Probe = ({ linkComponent, linkProp }) => {
			seen.push(useLinkComponent(linkComponent, linkProp))
			return null
		}
		render(
			<>
				<Probe />
				<LinkProvider linkComponent={RouterLink} linkProp="to">
					<Probe />
					<Probe linkProp="href" />
				</LinkProvider>
			</>
		)
		expect(seen).toEqual([
			{ linkComponent: 'a', linkProp: 'href' },
			{ linkComponent: RouterLink, linkProp: 'to' },
			{ linkComponent: RouterLink, linkProp: 'href' },
		])
	})
})

describe('Tooltip role and width', () => {
	it('gives the open tip role="tooltip" and keeps the text on the wrapper', () => {
		render(
			<Tooltip text="Banana count">
				<button>Count</button>
			</Tooltip>
		)
		const wrapper = screen.getByRole('button').parentElement
		expect(wrapper).toHaveAttribute('data-xd-tooltip', 'Banana count')
		expect(screen.queryByRole('tooltip')).toBeNull()
		fireEvent.mouseEnter(wrapper)
		expect(screen.getByRole('tooltip')).toHaveTextContent('Banana count')
		expect(screen.getByRole('tooltip')).not.toHaveAttribute('aria-hidden')
	})

	it('stretches with fullWidth, and a display class still wins', () => {
		const { rerender } = render(
			<Tooltip text="Kevin" fullWidth>
				<button>Row</button>
			</Tooltip>
		)
		const wrapper = () => screen.getByRole('button').parentElement
		expect(wrapper()).toHaveClass('grid', 'w-full')
		expect(wrapper()).not.toHaveClass('inline-flex')
		rerender(
			<Tooltip text="Kevin" fullWidth className="flex">
				<button>Row</button>
			</Tooltip>
		)
		expect(wrapper()).toHaveClass('flex', 'w-full')
		expect(wrapper()).not.toHaveClass('grid')
		rerender(
			<svg>
				<Tooltip text="Slice" as="g" fullWidth>
					<rect />
				</Tooltip>
			</svg>
		)
		expect(document.querySelector('g')).toHaveAttribute('class', 'w-full')
		rerender(
			<svg>
				<Tooltip text="Slice" as="g">
					<rect />
				</Tooltip>
			</svg>
		)
		expect(document.querySelector('g')).not.toHaveAttribute('class')
	})
})

describe('xedonium/testing', () => {
	const Lair = () => {
		const [confirming, setConfirming] = useState(false)
		const [modal, setModal] = useState(false)
		return (
			<>
				<button onClick={() => setModal(true)}>Open lair</button>
				<button onClick={() => setTimeout(() => setConfirming(true), 20)}>Delete later</button>
				<Modal open={modal} title="Lair" onClose={() => setModal(false)}>
					<button>Delete</button>
					<button onClick={() => setConfirming(true)}>Delete all bananas</button>
				</Modal>
				<ConfirmDialog
					open={confirming}
					title="Delete the bananas?"
					confirmLabel="Delete"
					onConfirm={() => setConfirming(false)}
					onCancel={() => setConfirming(false)}
				/>
			</>
		)
	}

	it('finds buttons in the dialog on top, not in the page', () => {
		render(<Lair />)
		expect(queryOpenDialog()).toBeNull()
		expect(queryDialogButton('Delete')).toBeNull()
		expect(() => getOpenDialog()).toThrow(/no open dialog/)
		fireEvent.click(screen.getByRole('button', { name: 'Open lair' }))
		expect(getOpenDialog()).toHaveAccessibleName('Lair')
		expect(getDialogButton('Delete')).toHaveTextContent('Delete')
		fireEvent.click(getDialogButton('Delete all bananas'))
		// the confirmation opened over the modal, so it is the one searched
		expect(getOpenDialog()).toHaveAccessibleName('Delete the bananas?')
		expect(getOpenDialog()).toContainElement(getDialogButton('Delete'))
		expect(queryDialogButton('Open lair')).toBeNull()
		// or name the dialog to search
		const modal = screen.getByRole('dialog', { name: 'Lair', hidden: true })
		expect(getDialogButton('Delete all bananas', { dialog: modal, role: { hidden: true } })).toBeInTheDocument()
	})

	it('waits for a dialog with findDialogButton', async () => {
		render(<Lair />)
		fireEvent.click(screen.getByRole('button', { name: 'Delete later' }))
		expect(queryDialogButton('Delete')).toBeNull()
		const button = await findDialogButton('Delete')
		expect(button).toBeInTheDocument()
		await act(async () => fireEvent.click(button))
		expect(queryOpenDialog()).toBeNull()
	})

	it('reads tooltip text without hovering', () => {
		render(
			<>
				<Tooltip text="Stuart's guitar">
					<button>
						<span>Guitar</span>
					</button>
				</Tooltip>
				<button>No tip</button>
			</>
		)
		expect(getTooltipText(screen.getByText('Guitar'))).toBe("Stuart's guitar")
		expect(getTooltipText(screen.getByRole('button', { name: /Guitar/ }))).toBe("Stuart's guitar")
		expect(getTooltipText(screen.getByRole('button', { name: 'No tip' }))).toBeNull()
	})
})
