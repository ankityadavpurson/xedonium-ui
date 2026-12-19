import { useState } from 'react'
import { Button, LogViewer } from 'xedonium'

const MESSAGES = [
	['info', 'lair', 'Kevin opened the banana vault'],
	['debug', 'queue', 'Minion 42 picked up the mop'],
	['warn', 'fridge', 'Banana stock running low'],
	['info', 'lair', 'Gru asked for a progress report'],
	['error', 'freeze-ray', 'Overheated after 5000ms'],
]

const logs = Array.from({ length: 40 }, (_, i) => {
	const [level, source, message] = MESSAGES[i % MESSAGES.length]
	return { id: i, level, source, message, timestamp: new Date(2026, 3, 2, 10, 42, i) }
})

export default function Demo() {
	const [showTimestamps, setShowTimestamps] = useState(true)
	return (
		<LogViewer
			logs={logs}
			density="compact"
			showTimestamps={showTimestamps}
			maxHeight="16rem"
			toolbarEnd={
				<Button variant="secondary" className="h-[38px]" onClick={() => setShowTimestamps(show => !show)}>
					{showTimestamps ? 'Hide times' : 'Show times'}
				</Button>
			}
		/>
	)
}
