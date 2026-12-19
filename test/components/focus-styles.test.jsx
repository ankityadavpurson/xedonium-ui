import { readdirSync, readFileSync } from 'node:fs'
import { fireEvent, render, screen } from '@testing-library/react'
import Button from '../../src/components/Button'
import Input from '../../src/components/Input'
import TextLink from '../../src/components/TextLink'
import Checkbox from '../../src/components/Checkbox'
import Chip from '../../src/components/Chip'
import List from '../../src/components/List'
import Sidebar from '../../src/components/Sidebar'
import Switch from '../../src/components/Switch'
import TimePicker from '../../src/components/TimePicker'
import Toast from '../../src/components/Toast'
import {
	focusCurrent,
	focusEdge,
	focusEdgeGroup,
	focusEdgePeer,
	focusField,
	focusGapGroup,
	focusGapPeer,
	focusInset,
	focusOver,
	focusText,
} from '../../src/components/focusClass'

describe('focus styles', () => {
	it('gives Button, TextLink and fields an explicit focus style', () => {
		render(
			<>
				<Button variant="secondary">Peel</Button>
				<Button>Steal</Button>
				<TextLink href="/lair">Lair</TextLink>
				<Input aria-label="Bananas" value="" />
			</>
		)
		expect(screen.getByRole('button', { name: 'Peel' })).toHaveClass(...focusEdge.split(' '))
		expect(screen.getByRole('button', { name: 'Peel' })).not.toHaveClass(focusCurrent)
		// filled: a line on the edge would have the colour of the button
		expect(screen.getByRole('button', { name: 'Steal' })).toHaveClass(...focusInset.split(' '))
		expect(screen.getByRole('link')).toHaveClass(...focusText.split(' '))
		expect(screen.getByRole('textbox')).toHaveClass(...focusField.split(' '))
	})

	it('draws the outline inside rows that are joined to their container', () => {
		render(<List items={[{ key: 'kevin', primary: 'Kevin', onClick: () => {} }]} />)
		expect(screen.getByRole('button')).toHaveClass(...focusEdge.split(' '))
	})

	// The outline has the colour of the fill there, so it would not show
	it('uses the text colour on filled surfaces', () => {
		render(
			<>
				<Sidebar
					activeKey="lair"
					items={[
						{ key: 'lair', label: 'Lair' },
						{ key: 'lab', label: 'Lab' },
					]}
				/>
				<Toast toast={{ msg: 'Bananas stolen', type: 'error' }} onClose={() => {}} />
				<TimePicker aria-label="Heist" value="09:30" onChange={() => {}} />
			</>
		)
		expect(screen.getByRole('button', { name: 'Lair' })).toHaveClass(...focusInset.split(' '))
		expect(screen.getByRole('button', { name: 'Lab' })).not.toHaveClass(focusCurrent)
		expect(screen.getByRole('button', { name: 'Dismiss' })).toHaveClass(focusCurrent)
		fireEvent.click(screen.getByText('09:30'))
		for (const option of screen.getAllByRole('option', { selected: true }))
			expect(option).toHaveClass(...focusInset.split(' '))
		for (const option of screen.getAllByRole('option', { selected: false }))
			expect(option).not.toHaveClass(focusCurrent)
	})

	it('marks the box of a Checkbox and the track of a Switch, not their label', () => {
		const { container, rerender } = render(
			<>
				<Checkbox label="Banana" checked={false} onChange={() => {}} />
				<Switch label="Alerts" checked={false} onChange={() => {}} />
			</>
		)
		const box = () => container.querySelector('input + span')
		const track = () => screen.getByRole('switch').firstChild
		expect(box()).toHaveClass(...focusEdgePeer.split(' '))
		expect(track()).toHaveClass(...focusEdgeGroup.split(' '))
		rerender(
			<>
				<Checkbox label="Banana" checked onChange={() => {}} />
				<Switch label="Alerts" checked onChange={() => {}} />
			</>
		)
		expect(box()).toHaveClass(...focusGapPeer.split(' '))
		expect(track()).toHaveClass(...focusGapGroup.split(' '))
	})

	it('puts the line of a Chip on its border, or inside when it is filled', () => {
		const { rerender } = render(<Chip onClick={() => {}}>Kevin</Chip>)
		expect(screen.getByRole('button')).toHaveClass(focusOver)
		rerender(
			<Chip onClick={() => {}} selected>
				Kevin
			</Chip>
		)
		expect(screen.getByRole('button')).toHaveClass(...focusInset.split(' '))
		expect(screen.getByRole('button')).not.toHaveClass(focusOver)
	})

	it('takes every focus outline from focusClass, so they stay alike', () => {
		const dir = 'src/components'
		const files = readdirSync(dir).filter(name => /\.tsx?$/.test(name) && name !== 'focusClass.ts')
		const own = /focus(?:-visible|-within)?:!?(?:-?outline(?!-none)|ring)/
		expect(files.filter(name => own.test(readFileSync(`${dir}/${name}`, 'utf8')))).toEqual([])
	})

	// In Tailwind v4 a plain `outline-none` also turns off `focus-visible:outline`; use `focus:outline-none` to hide one
	it('has no plain outline-none in any component', () => {
		const dir = 'src/components'
		const files = readdirSync(dir).filter(name => name.endsWith('.tsx') || name === 'inputClass.ts')
		const found = files.filter(name => /[\s"'`]outline-none/.test(readFileSync(`${dir}/${name}`, 'utf8')))
		expect(files.length).toBeGreaterThan(50)
		expect(found).toEqual([])
	})
})
