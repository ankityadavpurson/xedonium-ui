import { useState } from 'react'
import { Button, ConfirmDialog, Loader } from 'xedonium'

// Two outcomes plus Cancel: `secondaryAction` adds "Eat ripe only", and `busy` on it moves the spinner there while it
// runs. `busyIcon` swaps the fan spinner for the app's own Loader.
export default function Demo() {
	const [open, setOpen] = useState(false)
	const [running, setRunning] = useState(null)
	const run = action => {
		setRunning(action)
		setTimeout(() => {
			setRunning(null)
			setOpen(false)
		}, 1200)
	}
	return (
		<>
			<Button variant="danger" onClick={() => setOpen(true)}>
				Clear banana stash
			</Button>
			<ConfirmDialog
				open={open}
				onClose={() => setOpen(false)}
				onConfirm={() => run('all')}
				busy={running !== null}
				busyIcon={<Loader variant="spinner" size="sm" />}
				tone="danger"
				title="Clear banana stash"
				confirmLabel="Eat them all"
				busyLabel="Eating..."
				confirmButtonProps={{ 'data-testid': 'eat-all' }}
				secondaryAction={{
					label: 'Eat ripe only',
					busyLabel: 'Eating ripe...',
					busy: running === 'ripe',
					onClick: () => run('ripe'),
				}}
			>
				<p className="m-0">Kevin found 42 bananas in Gru&apos;s lab. 17 of them are ripe.</p>
			</ConfirmDialog>
		</>
	)
}
