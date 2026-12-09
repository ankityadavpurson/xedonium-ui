import { useState } from 'react'
import { Sidebar, GridIcon, HomeIcon, SettingsIcon } from 'xedonium'

// `onCollapsedChange` adds the toggle to the header. Collapsed, `collapsedHeader` keeps just the "M" mark, which
// turns into the expand button on hover or keyboard focus
const Logo = () => (
	<span className="inline-flex h-6 w-6 items-center justify-center bg-app-strong text-xs font-bold text-app-bg">M</span>
)

export default function Demo() {
	const [active, setActive] = useState('home')
	const [collapsed, setCollapsed] = useState(false)
	return (
		<div className="h-80">
			<Sidebar
				collapsed={collapsed}
				onCollapsedChange={setCollapsed}
				activeKey={active}
				onSelect={setActive}
				header={
					<span className="flex items-center gap-2">
						<Logo />
						<strong className="text-sm">Minion HQ</strong>
					</span>
				}
				collapsedHeader={<Logo />}
				items={[
					{ key: 'home', label: 'Lair', icon: <HomeIcon /> },
					{ key: 'grid', label: 'Missions', icon: <GridIcon />, badge: 3 },
					{ key: 'settings', label: 'Gadgets', icon: <SettingsIcon /> },
				]}
			/>
		</div>
	)
}
