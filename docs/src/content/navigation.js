export default {
	slug: 'navigation',
	label: 'Navigation',
	description: 'Moving around an app: bars, tabs, breadcrumbs, pagination and steps.',
	components: [
		{
			slug: 'backtotop',
			name: 'BackToTop',
			blocks: [
				{
					md: 'A button that appears once the page has scrolled past `threshold` px (300 by default) and scrolls back to the top, smoothly unless the reader prefers reduced motion (or `instant`). It is hidden, and out of the tab order, until it is needed. `position` is `bottom-right` (default), `bottom-left` or `bottom-center`; `label` names the button and is its tooltip.\n\nOn a page, just render `<BackToTop />`. For a scrolling panel pass `target` (a ref or an element) and `fixed={false}`, and put the button next to the scrolling element inside a `relative` wrapper.',
				},
				{
					example: 1,
				},
				{
					md: 'Change the corner, `shape` (`square` by default, or `circle`), `size`, or the icon (pass your own `children`). `showProgress` adds a ring that fills as the reader scrolls: see [ScrollProgress](/components/navigation/scrollprogress).',
				},
				{
					example: 2,
				},
			],
		},
		{
			slug: 'scrollprogress',
			name: 'ScrollProgress',
			blocks: [
				{
					md: 'Shows how far down the page the reader is, in two variants. `bar` (the default) is a thin line along the top of the page (`edge="bottom"` for the bottom) that fills as they scroll; `button` is a [BackToTop](/components/navigation/backtotop) button wrapped in a ring that fills instead.\n\nIt measures the page by default. For a scrolling panel pass `target` and `fixed={false}`, inside a `relative` wrapper. The bar is a `progressbar` for assistive technology. The same measurement is available as the [useScrollProgress](/hooks/usescrollprogress) hook.',
				},
				{
					example: 1,
				},
				{
					md: '`variant="button"` is the back-to-top button with a progress ring; it appears after `threshold` px, like `BackToTop`.',
				},
				{
					example: 2,
				},
			],
		},
		{
			slug: 'appbar',
			name: 'AppBar',
			blocks: [
				{
					md: "Sticky top bar. `links: [{ href, label, active?, ...extraLinkProps }]`. Also: `brand`, `logo`, `brandHref`, `actions`,\n`themeToggle`, `hideBrandOnMobile`, `linkComponent`, `linkProp`, `maxWidth`.\n\nInside the `header` of [`AppShell`](/components/application/appshell), pass `embedded` to drop the bar's own sticky frame, so there is no double border and no nested banner.",
				},
				{
					example: 1,
				},
			],
		},
		{
			slug: 'tabs',
			name: 'Tabs',
			blocks: [
				{
					md: 'Switches between panels of content in the same place, one at a time. Pass the tabs as `items`: `[{ key, label, content?, disabled? }]`. Controlled with `value` / `onChange`, or uncontrolled with\n`defaultValue`. Arrow, Home and End keys move between tabs. When there are more tabs than fit, scroll buttons appear at both ends (disabled at the ends) and the active tab is kept in view; `scrollButtons="never"` turns them off.\n\nOnly the active panel is rendered, and it starts fresh each time you switch: state inside it, such as the sort of a `DataGrid`, is not kept. To keep it, hold it in the parent.',
				},
				{
					example: 1,
				},
			],
		},
		{
			slug: 'breadcrumb',
			name: 'Breadcrumb',
			blocks: [
				{
					md: 'A trail of links that shows where the current page sits in the site. Pass the links as `items`: `[{ label, href? }]`; the last item is the current page. Supports `linkComponent` / `linkProp` for routers.',
				},
				{
					example: 1,
				},
			],
		},
		{
			slug: 'pagination',
			name: 'Pagination',
			blocks: [
				{
					md: 'Buttons for moving through a long list one page at a time. `page` is 1-based; `onChange` receives the new page. Add `pageSizeOptions`, `pageSize` and `onPageSizeChange` for a "Per page" select. Changing the size is up to you: usually go back to page 1 and recompute `pageCount`.\n\nThe buttons are 38px tall to line up with the per-page select, and Prev and Next share one width.',
				},
				{
					example: 1,
				},
			],
		},
		{
			slug: 'stepper',
			name: 'Stepper',
			blocks: [
				{
					md: 'Shows progress through a process with several steps, such as a checkout. Pass the steps as `steps`: `[{ label, description? }]`. `current` is the 0-based active step; the ones before it are done.',
				},
				{
					example: 1,
				},
				{
					md: '`ActionMenu` (see [ActionMenu](/components/overlay/actionmenu)) serves as the menu component.',
				},
			],
		},
		{
			slug: 'speed-dial',
			name: 'SpeedDial',
			blocks: [
				{
					md: 'A floating action button that fans out related actions. It opens on hover, on click and from the keyboard, and closes on outside click, Escape and after an action runs. `direction` (`up`, `down`, `left`, `right`) picks where the actions appear, `shape="circle"` makes every button round, and `position` fixes the whole control to a corner of the viewport.\n\nEach action needs a `label`: it is the tooltip and the accessible name. `showLabels` writes the labels beside the actions instead. Pass `icon` and `openIcon` to change the main button, and `color` (a variant name or any CSS color) to recolor it.',
				},
				{
					example: 1,
				},
			],
		},
		{
			slug: 'menu',
			name: 'Menu',
			blocks: [
				{
					md: 'A menu of actions that opens from a trigger button, with icons, `shortcut` hints, dividers (`{ key, divider: true }`) and `tone="danger"` items. Arrow keys move, Home / End jump, Enter or Space chooses, and Escape closes the menu and returns focus to the trigger. Outside clicks close it. Items take the same fields as [ActionMenu](/components/overlay/actionmenu): `description`, `badge`, `href` (a real link, with `linkComponent` / `linkProp` for router links), `tone="warning"` and `hasDialog`. For a plain, flat list of page actions, ActionMenu is lighter.',
				},
				{
					example: 1,
				},
				{
					md: '**Nested menus:** give an item `children` to make it open a submenu, to any depth. Hovering the item or pressing Right opens it, Left or Escape closes just that level, and a click anywhere in an open submenu counts as inside the menu.',
				},
				{
					example: 2,
				},
				{
					md: 'Leave out `trigger` and pass `anchorRef` with `open` / `onOpenChange` to anchor the menu to your own element and control it yourself.',
				},
				{
					example: 3,
				},
				{
					md: '**Same look as ActionMenu:** `look="actions"` gives the menu ActionMenu\'s appearance (uppercase labels, ruled rows, a fixed width), also in submenus. Use it when the app shows both menus, or when an action menu needs a submenu.',
				},
				{
					example: 4,
				},
				{
					md: '**Headings:** an item with a `heading` is a group label, not an item. The items after it, up to the next heading or divider, are grouped under it for screen readers (`role="group"`), and arrow keys skip it. It works in both looks. Or nest them: an item with `items` is a group, its `label` is the heading, and the items go inside it (dividers and submenus work there too).',
				},
				{
					example: 5,
				},
			],
		},
	],
}
