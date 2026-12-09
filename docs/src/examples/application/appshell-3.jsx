import { useState } from 'react'
import { AppShell, Sidebar, GridIcon, HomeIcon, SettingsIcon } from 'xedonium'

// The user collapses the sidebar from its header, and the choice is remembered in localStorage. The sidebar shows
// inline from `lg`, with the drawer below it
export default function Demo() {
	const [active, setActive] = useState('home')
	return (
		<AppShell
			className="!h-96 border border-app-border"
			header={<strong className="text-sm">Gru&apos;s lab</strong>}
			drawerBelow="lg"
			sidebarCollapsedStorageKey="minion-hq-sidebar"
			sidebar={(close, { collapsed, setCollapsed }) => (
				<Sidebar
					collapsed={collapsed}
					onCollapsedChange={setCollapsed}
					header={<strong className="text-sm">Minion HQ</strong>}
					collapsedHeader={<strong className="text-sm">M</strong>}
					activeKey={active}
					onSelect={key => {
						setActive(key)
						close()
					}}
					items={[
						{ key: 'home', label: 'Lair', icon: <HomeIcon /> },
						{ key: 'missions', label: 'Missions', icon: <GridIcon /> },
						{ key: 'settings', label: 'Gadgets', icon: <SettingsIcon /> },
					]}
				/>
			)}
		>
			<p>Showing: {active}</p>
		</AppShell>
	)
}
