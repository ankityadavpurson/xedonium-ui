export default {
	slug: 'application',
	label: 'Application',
	description: 'Building blocks for full app screens.',
	components: [
		{
			slug: 'navbar',
			name: 'Navbar',
			blocks: [
				{
					md: 'Plain horizontal nav (no sticky positioning or theme toggle; use `AppBar` for that). Supports `linkComponent` /\n`linkProp` for routers.',
				},
				{
					example: 1,
				},
			],
		},
		{
			slug: 'sidebar',
			name: 'Sidebar',
			blocks: [
				{
					md: 'Vertical navigation for an app, with icons, badges and nested groups. Pass the entries as `items`: `[{ key, label, icon?, href?, onClick?, badge?, children? }]`, where `children` makes a group. `activeKey` marks the current item and `collapsed` shows icons only.\n\nAn item with `section: true` is a caption such as "Main Menu" (a divider when collapsed). Labels cut off by the width show a tooltip. `bordered={false}` removes the separators, `density` is `dense`, `default` or `comfortable`, and `headerClassName` / `listClassName` replace the header and list padding.\n\n`onCollapsedChange` adds a collapse / expand toggle to the header. While collapsed, the header shows `collapsedHeader` (just the logo, say), which turns into the expand button on hover and keyboard focus, with a tooltip. `collapseLabel` and `expandLabel` rename the two buttons.',
				},
				{
					example: 1,
				},
				{
					example: 2,
				},
				{
					example: 3,
				},
			],
		},
		{
			slug: 'appshell',
			name: 'AppShell',
			blocks: [
				{
					md: 'Header on top, `sidebar` on the left, scrolling main area. Below the `md` breakpoint the sidebar moves into a drawer\nbehind a menu button. `sidebar` can be a function `(close) => node` to close the drawer on selection. The shell fills\nthe viewport height; size it with `className` when embedding.\n\n`sidebarCollapsedBelow="lg"` shows the sidebar as an icon rail between `md` and `lg`: use the function form, `(close, { inDrawer, collapsed })`, and pass `collapsed` to `Sidebar`. `menuButtonVariant` and `menuButtonProps` customise the mobile menu button. Put an `AppBar` with `embedded` in `header` to avoid a double frame.',
				},
				{
					example: 1,
				},
				{
					example: 2,
				},
				{
					md: '**Collapsible sidebar.** The function form also receives `setCollapsed`: pass it to `Sidebar onCollapsedChange` for a collapse / expand toggle in the sidebar header (it is undefined in the drawer, so the drawer gets no toggle). The user\'s choice wins over `sidebarCollapsedBelow`. `sidebarCollapsedStorageKey` remembers it in `localStorage`, `defaultSidebarCollapsed` sets where it starts, and `sidebarCollapsed` with `onSidebarCollapsedChange` controls it.\n\n`drawerBelow` moves the drawer breakpoint (`sm` to `xl`, default `md`), and `sidebarCollapsedBelow` takes `md` to `2xl`, so a sidebar that only shows inline from `xl` is `drawerBelow="xl"`. With server rendering, a stored choice applies right after hydration.',
				},
				{
					example: 3,
				},
			],
		},
		{
			slug: 'dashboard-and-statcard',
			name: 'Dashboard and StatCard',
			blocks: [
				{
					md: '`Dashboard` lays out an overview page, and `StatCard` is a tile on it that shows one figure.\n\n`StatCard` can also be a link or a button: `href` (with `linkComponent` / `linkProp` for a router) or `onClick` makes the whole tile clickable. `icon` sits top right, `status` adds a small chip coloured by `statusTone`, `disabled` marks a restricted tile, and `loading` shows a placeholder for the value.',
				},
				{
					example: 1,
				},
				{
					example: 2,
				},
			],
		},
		{
			slug: 'commandpalette',
			name: 'CommandPalette',
			blocks: [
				{
					md: 'A search box over the page for finding and running commands from the keyboard. Open it from a shortcut with [`useKeyboardShortcuts`](/hooks/usekeyboardshortcuts). Arrow keys move, Enter runs, Escape closes.\n\nFor server-side search pass `onQueryChange`, `loading` and the fetched `commands` (each can have a `group`); the palette then does not filter them again unless you set `filter`. `highlight` marks the matched text.',
				},
				{
					example: 1,
				},
				{
					example: 2,
				},
			],
		},
		{
			slug: 'notfoundpage',
			name: '404 Page',
			blocks: [
				{
					md: '`NotFoundPage` is a ready-made "page not found" screen: a large status code, a title, a short explanation and the way out, a link home and (with `onBack`) a "go back" button. It is not tied to 404: pass `code`, `title` and `description` for a 403, a 500 or a "coming soon" page. `children` render under the buttons (a search box, a list of suggestions). Use `homeHref={null}` to drop the home link, `linkComponent` / `linkProp` for a router link, and `fullScreen` to center it in the whole viewport.',
				},
				{
					example: 1,
				},
				{
					example: 2,
				},
			],
		},
		{
			slug: 'notificationcenter',
			name: 'NotificationCenter',
			blocks: [
				{
					md: 'A bell button that opens a dropdown list of notifications.\n\n`onViewAll` (or `viewAllHref`, a link) adds a "View all" action at the bottom of the dropdown; it closes the dropdown first, then calls your handler. `maxItems` shows only the newest few and the action then reads "View all (12)", with the total. Customize the text with `viewAllLabel`; `linkComponent` / `linkProp` make `viewAllHref` a router link.',
				},
				{
					example: 1,
				},
			],
		},
		{
			slug: 'networkconnection',
			name: 'NetworkConnection',
			blocks: [
				{
					md: 'Shows whether the client is connected. Set `status` yourself (`connected`, `connecting`, `disconnected` or `error`) to drive it from a socket or an API health check; add `details`, `latency` and an `onRetry` action.',
				},
				{
					example: 1,
				},
				{
					md: '**Detecting the connection.** Leave `status` out and it checks the browser: the `online` and `offline` events, and, with a `probeUrl`, whether the internet can really be reached (a small request, repeated every `interval` ms and when the browser comes back online), so a Wi-Fi network without internet shows as "Connected, no internet access" and not as online. `showConnectionInfo` adds the connection type and speed where the browser reports them, and `onStatusChange` tells you about changes. `variant` is `panel`, a small `badge`, or a `banner` that appears only while something is wrong. The same logic is available as the [useNetworkStatus](/hooks/usenetworkstatus) hook.',
				},
				{
					example: 2,
				},
				{
					md: '**As a banner.** `variant="banner"` shows a bar only while the connection is down, so put it under your `AppBar` (`className="sticky top-0 z-50"` keeps it in view). The check runs when the page loads, when the browser reports it is back online, every `interval` ms and when someone presses Retry, so recovery shows within a moment. The tint is translucent; add `solid` for an opaque bar that stays readable over an image or a pattern.\n\nNot sure how to see it? The Playground section for NetworkConnection has a **?** button at the top right of each example that explains four ways to test it, and the Simulate buttons below show each state without touching your network.',
				},
				{
					example: 3,
				},
			],
		},
	],
}
