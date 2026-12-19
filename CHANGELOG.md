# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses [Semantic Versioning](https://semver.org/).

Versions are bumped automatically on release from [Conventional Commit](https://www.conventionalcommits.org/)
messages (see [CONTRIBUTING.md](CONTRIBUTING.md#commit-messages)). Each release is also tagged `vX.Y.Z` on GitHub.

## [Unreleased]

## [1.32.0] - 2026-12-19

### Added

- `LogViewer`: `density="compact"` tightens the rows and drops the lines between them, and `showTimestamps={false}` hides the times (the search then skips them too) (#147).
- Theme token `--xd-focus-width` sets how thick the line is that shows keyboard focus on every component. It defaults to `1px` (#145).

### Changed

- `Tabs`: the panel starts fresh on every switch, so a component used in two tabs no longer carries its state (sort, page, search) from one to the other. Content that relied on sharing state between tabs should keep it in the parent (#149).
- Keyboard focus looks the same on every component, form fields included: the edge of the control lights up in `--color-app-primary`, in place of the 2px ring around it. Filled controls (a primary `Button`, the active page) show the line just inside, text links keep a small gap. The line lies inside the control, so a scrolling or `overflow: hidden` container no longer clips it, and it is an outline, so it also shows in Windows high contrast mode (#145).

### Fixed

- `Tabs` and `ActionMenu`: the keyboard focus outline was missing with Tailwind CSS v4 (#145).
- `Menu` and `ContextMenu`: the item focused with the keyboard has an outline as well as the faint background (#145).
- `Sidebar`, `TimePicker`, `Toast` and the controls of `Video`: the focus outline could have nearly the same colour as what is behind it. It now stands out in both themes (#145).

## [1.31.1] - 2026-12-19

### Fixed

- `DataGrid`: no longer crashes when `columns` changes and the sorted column is gone. The rows show in their original order, and the sort applies again if the column comes back (#148).
- `Field`: `className` is added to the input's built-in classes instead of replacing them, and an `id` of your own keeps the label linked to the input (#146).
- `ActionMenu`: the item focused with the keyboard has a background and an outline inside the item, in every tone. The outline used to be clipped to stray lines (#144).

## [1.31.0] - 2026-12-09

### Added

- `ConfirmDialog`: `confirmButtonProps` and `cancelButtonProps` pass props such as `aria-label`, `data-testid`, `className` or `tooltip` to the two buttons. The dialog keeps its own `onClick`, `disabled` and `variant` (#141).
- `ConfirmDialog`: `secondaryAction: { label, onClick, variant?, disabled?, busy?, busyLabel? }` adds a third button between Cancel and Confirm, for example "Delete read" next to "Delete all". It is disabled while the dialog is `busy`. Set `busy` on it too and the spinner shows on it instead of on Confirm (#141).
- `ConfirmDialog`: `busyIcon` replaces the fan spinner shown while `busy`, for example with the app's `Loader`. `null` shows the busy label alone (#141).
- `Modal`: `stackFooterBelow="sm" | "md"` stacks the footer's buttons full width below that breakpoint, with the last one (the main action) on top (#141).
- Icons: `PanelLeftCloseIcon`, `PanelLeftOpenIcon`, `PanelRightCloseIcon` and `PanelRightOpenIcon`, in the same square style as `PanelLeftIcon` (#141).
- `AppShell`: the user can collapse and expand the sidebar. The `sidebar` function also receives `setCollapsed` (undefined in the drawer), to pass to `Sidebar onCollapsedChange`. The user's choice wins over `sidebarCollapsedBelow`. `sidebarCollapsed` with `onSidebarCollapsedChange` controls it, `defaultSidebarCollapsed` sets where it starts, and `sidebarCollapsedStorageKey` remembers it in `localStorage`, shared by every shell with the same key (#141).
- `AppShell`: `drawerBelow` sets where the drawer takes over (`sm`, `md`, `lg` or `xl`, default `md`), and `sidebarCollapsedBelow` now takes `md`, `lg`, `xl` or `2xl`. A sidebar shown inline only from `xl` is `drawerBelow="xl"` (#141).
- `Sidebar`: `onCollapsedChange` adds a collapse / expand toggle to the header. While collapsed, the header shows `collapsedHeader` (for example just the logo), which turns into the expand button on hover and keyboard focus, with a tooltip. `collapseLabel` and `expandLabel` rename the two buttons (#141).
- Theme tokens for status colours: `--color-status-{success,warning,danger,info}` (tints and borders), with `-text` (text on the page or the tint), `-solid` (a filled background) and `-solid-text` (text on it). Tailwind classes such as `bg-status-danger/10`, `text-status-success-text` and `bg-status-info-solid` come with the preset and `tailwind-v4.css`. The defaults meet WCAG AA contrast in both themes, and a test checks it (#141).
- Theme tokens `--color-app-link` and `--color-app-link-hover`, used by links in `Markdown` and `RichTextEditor` content. They default to `app-text` and `app-strong`, so links look the same until you set them (#141).
- Theme token `--color-app-tint` for faint highlights (the Calendar range, selected DataGrid and Tree rows, the FileUpload drop target, the SortableList drop slot). It defaults to `app-soft`, so nothing changes until you set it (#141).
- `getThemeInitScript`: also sets `color-scheme` for the theme before the stylesheet loads, so scrollbars and form controls do not flash in the other scheme (`colorScheme: false` turns it off). `background: { light, dark }` sets the page colour for that moment too. Both are zero-specificity rules, so `styles.css` takes over once it loads (#141).
- `xedonium/theme-init.js`: the theme init script with the default options, as a file, for a static `index.html` (Vite, Nx, plain HTML) that cannot call the function (#141).
- `ThemeProvider` / `useAppTheme`: `faviconHref: { light, dark }` uses your own icons instead of the fan, and `faviconMode="system"` makes the favicon follow the browser's colour scheme (which the tab strip uses) with two `<link media>` tags, instead of the app's theme (#141).
- `LinkProvider`: set the router link once, `<LinkProvider linkComponent={Link} linkProp="to">`, instead of passing `linkComponent` / `linkProp` to every `ButtonLink`, `TextLink`, `Sidebar`, `Navbar`, `AppBar`, `Breadcrumb`, `Avatar`, `StatCard`, `NotificationCenter`, `NotFoundPage`, `Menu`, `ActionMenu`, `ContextMenu` and `Markdown`. A component's own props still win. `useLinkComponent()` gives your own components the same setting (#141).
- `xedonium/testing`: test helpers. `getDialogButton(name)`, `queryDialogButton` and `findDialogButton` find a button inside the open dialog on top; `getOpenDialog` and `queryOpenDialog` return that dialog; `getTooltipText(element)` reads a Tooltip's text without hovering. They use `@testing-library/dom`, now an optional peer dependency (#141).
- `Tooltip`: `fullWidth` stretches the wrapper and the trigger, for sidebar rows and full-width buttons (#141).

### Changed

- `ConfirmDialog`: on phones the buttons now stack full width with Confirm on top. `stackFooterBelow` moves the breakpoint to `md`, or `false` keeps them in one row (#141).
- Status colours now come from the new tokens, and the defaults match `Toast`. Most components look the same. These change slightly (#141):
  - `Badge` `danger` is red-700 instead of red-600.
  - Filled `Chip`s in the dark theme keep the darker fill with white text instead of a light fill with black text.
  - Soft `Alert`, `Chip` and `NetworkConnection` banner text uses the shared shades. Danger and info text is a little lighter in light mode and a little brighter in dark mode.
  - `StatCard` "up" trends and warning items in `ActionMenu` and `Menu` are a shade darker, for AA contrast on the page background.
- `app-soft` is documented as a text colour. Components that used it as a background now use `app-tint` (#141).
- `Tooltip`: the open tip has `role="tooltip"` and is no longer hidden from screen readers, so tests can use `getByRole('tooltip')`. The wrapper carries the text in `data-xd-tooltip` (#141).

### Fixed

- `getThemeInitScript`: the theme is still applied when `localStorage` is blocked (it was skipped), and values can no longer end the inline `<script>` early (`</script>` in a storage key is escaped) (#141).

## [1.30.2] - 2026-12-09

### Changed

- `useAppTheme`: `favicon` now defaults to `false`, the same as on `ThemeProvider`. Calling the hook directly no longer replaces the page's favicon with the fan icon. Pass `favicon: true` to keep it (#141).
- With `favicon` on, the theme only writes `<link id="app-favicon">`, which it adds after the page's icon links if it is missing. It no longer rewrites the first `<link rel="icon">` of the page, so an app's own icons are left alone (#141).

### Fixed

- Theme: switching the theme while the tab is hidden, for example from another tab or a script, no longer logs `InvalidStateError: Transition was aborted because of invalid state (Document hidden)`. The view transition is skipped while the page is hidden, and an aborted transition's `ready` and `updateCallbackDone` rejections are caught. The theme still changes in both cases (#141).

- `Tooltip`: long text with no spaces, such as a hash or a URL, now wraps inside the tooltip instead of running past its right edge. The overflowing text had no background behind it, so content beside the tooltip, such as a `Badge`, showed through and looked as if it were drawn on top (#139).

## [1.30.0] - 2026-11-22

### Added

- `RelativeTime` shows a moment as a live relative label ("3 minutes ago", "yesterday", "in 2 months") in a `<time>` element, with the full date and time, to the second and with the time zone, in a `Tooltip` on hover and keyboard focus (#135).
  - The label updates every 30 seconds; `tick` changes that (in milliseconds, at least 1000). Instances with the same `tick` share one timer, which stops when none of them is mounted. `tick={false}` (or `0`) makes a static label, worked out when the component renders, with no timer.
  - Labels are English by default; `locale` changes the label and the tooltip. `tooltip={false}` leaves the tooltip out.
  - Up to a minute in the future reads as "now", so a server clock slightly ahead of the browser does not show "in 14 seconds".
  - Server rendering: the server writes a label for the moment it renders, and the browser replaces it right after hydration, without a mismatch warning.
  - `formatRelative(date, now?, locale?)` and `formatAbsolute(date, locale?, timeZone?)` are exported for use outside React.

## [1.29.0] - 2026-11-22

### Added

- Every subpath module also has a named export, with the same name as in the root package, next to its default export: `import { BackToTop } from 'xedonium/BackToTop'`, `import { SearchIcon } from 'xedonium/icons/Search'`, `import { useMediaQuery } from 'xedonium/hooks/useMediaQuery'`. A test checks every component, hook and icon module (#131).
- `xedonium/theme/initScript` exports `getThemeInitScript` from a module without React, so it can be imported where only server code runs, such as a Next.js App Router layout (a Server Component) or an Astro page. `xedonium/theme` cannot be imported there, because it creates a React context.

### Docs

- A new [Server rendering](https://xedonium.com/foundations/server-rendering) page under Foundations shows the setup for Next.js (App Router and Pages Router), React Router 7 and Remix, Gatsby, Astro, Vite and custom servers, and any other framework: where the provider, styles and theme init script go, `suppressHydrationWarning` on `<html>`, React Server Components, and islands (import hydrated components from their subpath, keep `ThemeToggle` in the provider's island, and put components with JSX props in a `.tsx` file) (#131).

## [1.28.2] - 2026-11-19

### Changed

- The package description on npm now matches the website: React and Tailwind components with no runtime dependencies, forms, charts, overlays and 470+ icons.

### Docs

- The docs site has PNG and ICO favicons (48px, 192px, `favicon.ico` and an Apple touch icon) next to the SVG, so search results show its icon; `/favicon.ico` no longer returns a 404.
- The landing page, meta description and README say 470+ icons instead of the stale 160+, and `docs:check` keeps the count honest.

## [1.28.1] - 2026-11-19

### Fixed

- Server rendering: every component now renders to a string in plain Node (no `window` or `document`) without throwing or React warnings, and hydrates without a mismatch.
  - `Modal`, `Drawer`, `ConfirmDialog`, `CommandPalette`, `Portal`, a full screen `Backdrop` and the panels of `Menu`, `Select`, `Popover` and the pickers no longer throw `document is not defined`. They render nothing in the server HTML and appear right after hydration, like the overlays of other UI libraries. Without server rendering they appear on the first render, as before.
  - `Tooltip`, `AppBar`, the pickers, `Select`, `Sound`, `Video`, `RichTextEditor` and others no longer print "useLayoutEffect does nothing on the server".
  - `useMediaQuery` (and so `AppShell`) is `false` on the server and while hydrating, then follows the query. It used to read the browser during the first render, so a narrow screen mismatched the server HTML.
  - `Calendar` reads today's date once and again after mount, `useNetworkStatus` and `NetworkConnection` assume online until mounted, and `Video` picks its `Auto` resolution for an ordinary screen and link until mounted, so none of them differ from the server HTML.

### Added

- `Alert` has a `variant` prop: `soft` (the default, unchanged) or `solid`, an opaque style with the same colors as `Toast`, so an alert stays readable over an image or a pattern.
- `NetworkConnection` has a `solid` prop for the `banner` variant: an opaque bar with the same colors as `Alert` `variant="solid"`.

## [1.27.1] - 2026-11-10

### Added

- `Progress` has an `aria-label` prop, for an accessible name when there is no visible `label`.

### Changed

- `Menu`, `ActionMenu` and `Popover`: a trigger that shows text is now named by that text, unless `label` contains it (for example `trigger="Bananas"` with `label="Lair actions"` is announced as "Bananas"). Icon and symbol-only triggers are still named by `label`, and so is the menu or panel. Tests that find such a trigger by its `label` need to use the visible text instead.

### Fixed

- Accessibility fixes from a second axe audit of every component, with menus, dropdowns and dialogs opened:
  - Label in Name: the `Menu`, `ActionMenu` and `Popover` trigger change above, and the `Calendar` year switcher includes its visible text in its name (for example "2026, choose year").
  - `Progress` always has an accessible name: without a `label` or `aria-label` it is named "Loading" (indeterminate) or "Progress".
  - `Drawer` renders its dialog on a `<div>` instead of an `<aside>`, which does not allow the dialog role.
  - `CommandPalette` keeps its empty message out of the listbox children, so the listbox only holds options.

## [1.27.0] - 2026-11-10

### Added

- 226 new outline icons in the same 2px square style (each also importable as `xedonium/icons/<Name>`), grouped by theme:
  - Animals: `CatIcon`, `DogIcon`, `FishIcon`, `BirdIcon`, `RabbitIcon`, `TurtleIcon`, `SquirrelIcon`, `BugIcon`, `BeefIcon`, `PiggyBankIcon`, `ButterflyIcon`, `ShellIcon`, `WavesIcon`, `PawPrintIcon`, `FootprintsIcon`, `BoneIcon`.
  - Home: `HouseIcon`, `BuildingIcon`, `Building2Icon`, `CastleIcon`, `BedIcon`, `BathIcon`, `SofaIcon`, `ArmchairIcon`, `CookingPotIcon`, `RefrigeratorIcon`, `MicrowaveIcon`, `UtensilsIcon`, `LampIcon`, `LampFloorIcon`, `ChairIcon`, `DoorOpenIcon`, `LightbulbIcon`, `PlugIcon`, `FanIcon`, `HeaterIcon`, `WashingMachineIcon`, `BrushIcon`, `SprayCanIcon`.
  - Computer and technology: `LaptopMinimalIcon`, `PcCaseIcon`, `WatchIcon`, `HeadphonesIcon`, `WebcamIcon`, `RouterIcon`, `BluetoothIcon`, `RadioIcon`, `AntennaIcon`, `UsbIcon`, `BracesIcon`, `FileCodeIcon`, `BatteryIcon`, `BatteryChargingIcon`, `CableIcon`, `ScanFaceIcon`.
  - Roads and traffic: `RoadIcon`, `RouteIcon`, `SignpostIcon`, `MapIcon`, `TrafficConeIcon`, `ConstructionIcon`, `TrafficLightIcon`, `CircleSlashIcon`, `OctagonAlertIcon`, `TriangleAlertIcon`, `ParkingCircleIcon`, `ParkingSquareIcon`, `NavigationIcon`, `CompassIcon`, `LocateFixedIcon`, `BridgeIcon`, `MilestoneIcon`, `FuelIcon`, `GaugeIcon`.
  - Food and beverages: `CherryIcon`, `GrapeIcon`, `CitrusIcon`, `CarrotIcon`, `BeanIcon`, `SaladIcon`, `WheatIcon`, `SandwichIcon`, `PizzaIcon`, `SoupIcon`, `HamburgerIcon`, `CroissantIcon`, `CakeIcon`, `DonutIcon`, `CoffeeIcon`, `CupSodaIcon`, `GlassWaterIcon`, `MilkIcon`, `ChefHatIcon`, `ForkKnifeIcon`, `WineIcon`, `BeerIcon`, `IceCreamBowlIcon`.
  - Clocks and time: `Clock1Icon`, `Clock2Icon`, `Clock4Icon` to `Clock12Icon` (every hour face; `Clock3Icon` already existed), `AlarmClockIcon`, `TimerIcon`, `TimerResetIcon`, `HourglassIcon`, `StopwatchIcon`, `CalendarDaysIcon`, `CalendarClockIcon`, `CalendarCheckIcon`, `CalendarPlusIcon`, `CalendarXIcon`, `BellRingIcon`, `BellDotIcon`.
  - Science: `FlaskConicalIcon`, `FlaskRoundIcon`, `TestTubeIcon`, `TestTubesIcon`, `BeakerIcon`, `DnaIcon`, `MicroscopeIcon`, `AtomIcon`, `MagnetIcon`, `OrbitIcon`, `TelescopeIcon`, `SatelliteIcon`, `PipetteIcon`, `CalculatorIcon`, `SigmaIcon`, `PiIcon`, `RadicalIcon`, `CloudRainIcon`, `CloudSnowIcon`, `CloudLightningIcon`, `ThermometerIcon`, `ChartLineIcon`, `FileSearchIcon`.
  - Plants and nature: `SproutIcon`, `FlowerIcon`, `Flower2Icon`, `TreeDeciduousIcon`, `TreePineIcon`, `TreePalmIcon`, `TreesIcon`, `ShovelIcon`, `LeafIcon`, `DropletsIcon`, `SnowflakeIcon`, `MountainIcon`, `MountainSnowIcon`, `FlameIcon`, `EarthIcon`, `RecycleIcon`, `WindIcon`, `SunsetIcon`.
  - People: `UserRoundIcon`, `UsersRoundIcon`, `ContactRoundIcon`, `BabyIcon`, `HeartHandshakeIcon`, `HandshakeIcon`, `SmileIcon`, `LaughIcon`, `FrownIcon`, `AngryIcon`, `MehIcon`, `HandIcon`, `EarIcon`, `BrainIcon`, `VideoIcon`, `PersonStandingIcon`, `AccessibilityIcon`, `BikeIcon`, `GraduationCapIcon`, `BriefcaseBusinessIcon`, `StethoscopeIcon`.
  - Sports and games: `VolleyballIcon`, `DribbbleIcon`, `CircleDotIcon`, `DumbbellIcon`, `TentIcon`, `SailboatIcon`, `ShipIcon`, `TrophyIcon`, `MedalIcon`, `ChessIcon`, `Dice1Icon` to `Dice6Icon` (every die face), `PuzzleIcon`, `GoalIcon`, `FlagIcon`.
  - Clothing and accessories: `ShirtIcon`, `GlassesIcon`, `GemIcon`, `ShoppingBagIcon`, `BackpackIcon`, `BriefcaseIcon`, `CrownIcon`.
  - Vehicles: `CarIcon`, `CarFrontIcon`, `CarTaxiFrontIcon`, `ScooterIcon`, `BusIcon`, `TrainIcon`, `TramIcon`, `TrainFrontIcon`, `PlaneIcon`, `HelicopterIcon`, `AnchorIcon`, `TruckIcon`, `TractorIcon`, `ForkliftIcon`, `LuggageIcon`, `MapPinnedIcon`, `PlugZapIcon`, `WheelIcon`.
  - Same drawing under a newer name: `TriangleAlertIcon` is `AlertTriangleIcon`.

### Changed

- Redrew icons that did not read clearly: `BabyIcon`, `BackpackIcon`, `BeanIcon`, `BeefIcon`, `BirdIcon`, `BoneIcon`, `BridgeIcon`, `CableIcon`, `CastleIcon`, `CatIcon`, `CherryIcon`, `CroissantIcon`, `DnaIcon`, `DogIcon`, `DonutIcon`, `DoorOpenIcon`, `EarthIcon`, `FlameIcon`, `FootprintsIcon`, `GoalIcon`, `HandIcon`, `HelicopterIcon`, `MilkIcon`, `OrbitIcon`, `PiIcon`, `PipetteIcon` (now with a drop), `PiggyBankIcon` (now with a coin), `SandwichIcon`, `SatelliteIcon`, `ShellIcon`, `ShovelIcon`, `SprayCanIcon`, `SquirrelIcon`, `TurtleIcon`, `VolleyballIcon`, `ButterflyIcon`, `CarrotIcon`, `CookingPotIcon`, `HandshakeIcon`, `HeartHandshakeIcon`, `IceCreamBowlIcon`, `RecycleIcon`, `UsbIcon`, `ArmchairIcon`, `BrainIcon`, `ForkliftIcon`, `SofaIcon`, `TractorIcon`, `AtomIcon`, `BrushIcon`, `ChefHatIcon`, `ChessIcon` (now a knight), `CitrusIcon` (now a wedge), `DribbbleIcon`, `ForkKnifeIcon`, `PizzaIcon`, `PuzzleIcon`, `ShirtIcon`, `ThermometerIcon`, `TrafficLightIcon`, `TrainIcon`, `TramIcon`, `TreeDeciduousIcon`, `AngryIcon`, `FrownIcon` and `LaughIcon`. `FileCodeIcon` and `FileSearchIcon` use the same full-width page as the other file icons.
- Redrew older icons to the standard shapes: `LinkIcon` and `UnlinkIcon` are chain links, `LockIcon` and `UnlockIcon` have a rounded shackle, `QrCodeIcon` has three finder squares with code marks, `FingerprintIcon` has more ridges, `BanknoteIcon` has corner marks, and `ShapesIcon` puts the triangle on top.
- Icons that shared a drawing now differ. `GridIcon` is a square split in nine, and `LayoutGridIcon` keeps the four separate tiles. `MaximizeIcon` and `MinimizeIcon` are diagonal arrows, and `FullscreenIcon` and `FullscreenExitIcon` keep the corner brackets. `HouseIcon` has a chimney, so it differs from `HomeIcon`.
- `LaptopMinimalIcon` is now a laptop with a base (it used to match `LaptopIcon`), and `ClockIcon` shows ten past ten so it no longer matches `Clock4Icon`.

## [1.26.2] - 2026-11-05

### Fixed

- Keyboard focus is no longer clipped or missing: `Sidebar` entries and `AppBar` links draw their focus outline inside the element (a scrolling parent cut it off), and `Tree` items show a focus outline on the focused row (there was none).
- `Tabs` show a clean inset focus ring around the focused tab when you use the keyboard, instead of the browser's default outline, which was clipped by the tab list.

## [1.26.1] - 2026-11-05

### Added

- `Accordion` and `AccordionSection` have a `headingLevel` prop (2 to 6, default 3) so their headers can follow the heading above without skipping a level.

### Fixed

- Accessibility fixes from an axe audit of every component:
  - `VirtualList` no longer puts `aria-rowcount` on its list role, and `NestedTable` only sets `aria-controls` when the details row it points to exists.
  - `TransferList` is a plain list of checkboxes, not a listbox of options that contain checkboxes; a `Sidebar` section caption is a plain list item; a horizontal `Timeline` can be focused to scroll it with the keyboard.
  - Text contrast: `Button` and `Chip` success / info (and `Chip` danger in dark mode) pass WCAG AA, `CodeDisplay` uses the custom `colors.text` for its caption, Copy button and line numbers, and `LogViewer` no longer fades stack-trace lines.
  - Label in Name: calendar days are named with the weekday, day, month and year (for example "Sunday, November 1, 2026"), `PipelineGraph` nodes put their visible text first (for example "build main 2m, success").

## [1.26.0] - 2026-11-05

### Added

- `DataGrid` has a `density` prop: `compact` tightens the padding of the cells, header, selection column and loading skeletons (and lowers the default `rowHeight` to 32 when `virtualized`). The default `comfortable` is unchanged (#114).
- `Card` has a `headingLevel` prop (2 to 6, default 3) so its title can follow the heading above it without skipping a level (#116).

### Fixed

- `Badge` `success` and `info` use darker backgrounds (emerald-700, sky-700) so the white text passes WCAG AA contrast (#117).
- The `Copy` button of `CodeDisplay` has a hit area of at least 24 x 24 px (larger on touch screens) without changing how the caption looks (#115).

## [1.25.2] - 2026-11-03

### Changed

- The project is now called `xedonium`: package, site and AI catalog references to `xedonium-ui` were updated.

## [1.25.1] - 2026-11-01

### Fixed

- `Sidebar` shows each entry's label in a `Tooltip` when `collapsed`, instead of the browser's native `title`; the entry keeps its `aria-label` (#112).

## [1.25.0] - 2026-10-31

### Added

- `Menu`, `ContextMenu` and `ActionMenu` items accept `heading`: a group label that is not a menu item for screen readers. The items after it are grouped under it (`role="group"`), and arrow keys skip it. It works in both looks. An item with `items` is also a group, with its `label` as the heading (#109).

## [1.24.0] - 2026-10-31

### Added

- `Menu` and `ContextMenu` items accept `description`, `badge`, `href` (a real link, with `target` and `external`), `tone: 'warning'` and `hasDialog`, as in `ActionMenu`; `linkComponent` and `linkProp` swap in a router link for site paths. The new `look="actions"` prop gives the menu the look of `ActionMenu` (uppercase labels, ruled rows, a fixed width), also in submenus; the default look is unchanged (#107).

## [1.23.0] - 2026-10-30

### Added

- `ActionMenu` items accept `href`, which renders a real link (`<a role="menuitem">`) so navigation items support middle-click and "copy link address" and are announced as links; `onClick` is now optional. `linkComponent` and `linkProp` swap in a router link, as in `Breadcrumb`, and `target` (for example `_blank`, which also sets a safe `rel`) opens a link elsewhere. Links to another site (`target="_blank"` or an absolute http(s) address) show an arrow, and `external` turns it on or off (#105).
- `ActionMenu` is keyboard friendly: opening it focuses the first item, Arrow Up / Down (wrapping), Home and End move between items, Space chooses a link item and Tab closes the menu (#105).

## [1.22.0] - 2026-10-29

### Added

- `Calendar` has a `jumpMode` prop: `dropdown` turns the title into a month/year picker (months and years outside `min` / `max` are disabled), and `input` lets you type a DD / MM / YYYY date and jump to it. The default `none` keeps the plain title.
- `Video` has an `autoQuality` prop (on by default): with more than one source it adds an `Auto` quality that picks the highest resolution fitting the player size, pixel ratio and connection, and steps down when playback stalls. `defaultQuality` still wins when set.

### Changed

- `Calendar` previous / next buttons use chevron icons instead of text characters.

## [1.21.0] - 2026-10-29

### Added

- `Timeline` has an `orientation` prop: `horizontal` runs the events (and branches) left to right.
- `Timeline` can draw a branched, git-graph style timeline: events take a `branch`, a branch splits off with `forkFrom` and joins back with `mergeFrom`, and the new `branches` prop orders and labels the lanes.
- `Drawer` can open from the `top` or `bottom` (`side`, with `height` to size them) and has an `animated` option that slides it in and out and fades the backdrop.
- `ContextMenu` opens a `Menu` at the pointer when its children are right-clicked (or the Menu key is pressed), with the same items, shortcuts, danger tone and submenus.
- `Switch` has a `showState` prop that prints | (on) or 0 (off) inside the track.

## [1.20.0] - 2026-10-28

## [1.18.0] - 2026-10-28

### Added

- `CodeDisplay` and `Markdown` fenced code now color `yaml` / `yml` (keys, quoted scalars, comments, booleans, numbers and GitHub Actions `${{ }}` expressions). The built-in `highlight` function is exported so a custom `highlighter` can fall back to the defaults.

## [1.16.0] - 2026-10-27

### Added

- `Table` accepts `rowProps(row)` (extra attributes such as `className` or `aria-selected` for a row) and `isRowHidden(row)`, which hides a row with the `hidden` attribute but keeps it mounted, so filtering does not reload images or reset inputs. The last visible row has no bottom border, and the empty message shows when no row is visible (#70).
- `Sidebar` accepts `divider: true` items (an unlabeled `section` renders the same), `textCase="none"`, `iconSize`, `itemClassName`, `width` and `borderRight` (independent of `bordered`); an item's `label` is optional for dividers. `AppShell` accepts `sidebarFullHeight`, which puts the header over the content column only (#77).
- `MultiSelect` accepts `creatable` (with `createLabel` and `onCreate`): Enter or a comma adds the typed text as a value even if it is not in `options`, an `Add "text"` row offers the same, and duplicates are never added (#79).
- `Markdown` accepts `inline`, which renders only the inline subset into a fragment (or a `span` with `className`), for short strings inside a heading or paragraph (#80).
- `ScrollProgress` accepts `barClassName`, and the bar fill and the ring stroke (also on `BackToTop`) read the `--xd-progress` CSS variable (#83).
- Primary colour tokens `--color-app-primary`, `--color-app-primary-hover` and `--color-app-primary-text` (and the `app-primary`, `app-primary-hover` and `app-primary-text` colours in the Tailwind preset and `tailwind-v4.css`): the default `Button` / `ButtonLink` and the keyboard focus ring read them. They default to the previous colours, so nothing changes until you override them on `:root` (#84).
- `ActionMenu` items accept `tone: 'danger'` (red text, icon, hover and focus background) next to `warning` (#75).
- `ConfirmDialog` accepts `maxWidth` (a `max-w-*` class), `confirmDisabled` and `confirmVariant` (#76).
- `Input` accepts `clearable` (and `clearLabel`): a clear button shows while there is a value, Escape clears too, and focus returns to the input (#78).
- `Badge` accepts `shape` (`square`, `rounded` or `pill`; default `square`) (#81).
- `StatCard` accepts `size="compact"`, which puts the value beside the label in a shorter tile (#82).

### Fixed

- `Field`: `required` now defaults to `false` (it was `true`, so every field was announced as required) and, when set, also
  puts the native `required` attribute on the input, so browser validation and `:invalid` styling work. **Note:** forms
  that relied on the old default should pass `required` explicitly (#73).
- `Image`: the fallback is cleared when `src` changes, and an image that failed before hydration now shows the fallback (#71).
- `FileUpload`: dropped files are filtered by `accept` like the picker (new `onReject` receives the rest), the input is reset
  so the same file can be chosen twice, and `clearOnSelect` forgets the selection after `onChange` (#72).
- `Tooltip`: a display utility in `className` (`flex`, `block`, ...) replaces the wrapper's default `inline-flex` (#74).

## [1.15.0] - 2026-10-18

### Added

- `DataGrid` accepts `virtualized` (with `rowHeight`, default 40, and `height`, default 400): only the rows in view are rendered,
  between spacer rows, with a sticky header and `aria-rowcount` / `aria-rowindex`. All rows scroll in one list unless
  `pageSize` is set; sorting, search and selection cover every row. Row heights must be fixed (#67).
- Brand logo icons: `WindowsIcon`, `AppleIcon`, `LinuxIcon`, `AndroidIcon`, `UbuntuIcon`, `DebianIcon`, `FedoraIcon`,
  `FreeBsdIcon` and database logos `MysqlIcon` (name and logo), `MysqlNameIcon` (name only), `MysqlLogoIcon` (dolphin only), `PostgresqlIcon`, `MongodbIcon`, `SupabaseIcon`, `FirebaseIcon`, `MariadbIcon`,
  `SqliteIcon`, `RedisIcon` (current "R" mark), `OldRedisIcon` (the classic layered logo), `ElasticsearchIcon`, `CassandraIcon`. They are filled one-colour marks (`currentColor`) from
  Simple Icons (CC0), except Windows, which is drawn here. Not included: Chrome OS, SQL Server and Oracle, which are not
  in a licensed icon set (#68).
- `ThemeProvider` / `useAppTheme` accept `defaultTheme` (`light`, `dark` or `system`, default `system`): the theme used until
  the user chooses one. The default is never stored; only a different choice is, and `system` is stored when it is not
  the default. New `getThemeInitScript({ storageKey, defaultTheme })` returns an inline script that sets `data-theme`
  before the first paint (#65).
- `Carousel` accepts `previousLabel`, `nextLabel` and `dotLabel(index)` to change the wording of the buttons and dots
  (aria-label and tooltip), for example "Previous order" or a translation (#66).

## [1.14.0] - 2026-10-15

### Added

- Icons `ArrowUpDownIcon`, `ArrowLeftRightIcon`, `ChevronsUpDownIcon`, `CpuIcon`, `LaptopIcon`, `KeyboardIcon`, `MouseIcon`, `MemoryStickIcon` and `TabletIcon` (#62).

### Fixed

- `Calendar` (and `DatePicker`, `DateTimePicker`, `DateRangePicker`): the month buttons are disabled when the previous or next month has no day within `min` / `max`, `PageUp` / `PageDown` and the arrow keys no longer move outside the range or onto a disabled day, and with nothing selected it opens on the nearest allowed month. A time on `min` / `max` no longer disables its own day (#63).

## [1.13.0] - 2026-10-13

### Added

- `PipelineGraph`: a left-to-right job dependency graph (like the workflow view on GitHub Actions) with status icons, per-node `icon`, `description`, `trailing`, `className` and `disabled`, elbow connectors, drag or touch to pan, `onNodeClick` / `selectedId` and `renderNode`. The grid layout is exported as `layoutPipeline`.

## [1.12.0] - 2026-10-13

### Added

- `CodeDisplay` and `Markdown` fenced code now color `html` (also `xml`, `svg`), `css` (also `scss`), `apache` (also `htaccess`) and `nginx`, and take a `highlighter` prop to plug in your own tokenizer for other languages. The `Highlighter` type is exported.

### Changed

- Tailwind v4 is supported: the `tailwindcss` peer range is now `^3.4.0 || ^4.0.0`, the README has a Tailwind v4 setup section and `xedonium/tailwind-v4.css` provides the dark variant, `app-*` colours and animations.

## [1.11.0] - 2026-10-10

### Added

- `RichTextEditor` (**beta**): a WYSIWYG editor with no dependencies (bold, italic, headings, lists, quotes, code, alignment, colors, links, images, tables, undo and redo). HTML is sanitized by an allowlist on the way in and out; `format="markdown"` edits Markdown. Images can be resized (corner handle, width presets) and table columns dragged by their borders. Also exports `sanitizeHtml`, `markdownToHtml` and `htmlToMarkdown`, and six icons (`ListOrderedIcon`, `QuoteIcon`, `TableIcon`, `PaletteIcon`, `HighlighterIcon`, `RemoveFormattingIcon`).

## [1.10.0] - 2026-10-10

### Added

- `NestedTable` (tree rows and master-detail rows with lazy loading, exclusive, row actions), `LogViewer` (level filter with counts, debounced search with highlights, follow-the-newest with "Jump to latest", full screen, `parseLogFile`), `FileExplorer` (grid, list and tree layouts, breadcrumbs, filter, lazy folders), `PasswordStrengthInfo` with custom rules (`rules`, `extraRules`, `passwordRules`, `onResult`) and `NetworkConnection` (detects online, offline and no internet; panel, badge and banner).
- `BackToTop` (appears after scrolling, smooth scroll to the top, optional progress ring) and `ScrollProgress` (a `bar` along the top of the page, or a `button` with a ring), with the `useScrollProgress` hook.
- `useDebouncedValue` (with `leading` and `maxWait`), `useNetworkStatus`, `useMediaQuery` and `useUnsavedChanges` (asks before leaving a form with unsaved changes: the browser prompt plus held-back link clicks) hooks.
- `NotificationCenter`: a "View all" footer (`onViewAll` or `viewAllHref`) and `maxItems`. `Modal`: `fullScreen`, `fullScreenToggle`, `defaultFullScreen` and `onFullScreenChange`.

## [1.9.0] - 2026-10-08

### Added

- `Markdown` component: GitHub-style Markdown (tables, task lists, nested lists, fenced code with highlighting, images, router-aware links) with no dependencies. HTML in the source stays text and unsafe URLs are not rendered as links or images.

## [1.8.0] - 2026-10-08

### Added

- `ThemeProvider` / `useAppTheme` accept `allowSystem`: a third `system` mode that follows the device theme and is the
  default. `useTheme()` now also returns `themeMode`, `setThemeMode` and `allowSystem`; `toggleTheme` and `ThemeToggle`
  cycle system, light, dark (a monitor icon shows while following the device). New `ThemeMode` type. Without the option
  nothing changes.
- Switching the theme now crossfades the whole page (View Transitions API) instead of fading elements one by one;
  browsers without it, and users who prefer reduced motion, keep the plain colour transitions.

## [1.7.1] - 2026-10-07

### Added

- `Modal`, `Drawer` and `useDialogFocus` accept `initialFocusRef` to choose the element focused on open; the
  `data-autofocus` attribute is now documented (#46).
- Icons `BanIcon`, `ArrowUpRightIcon`, `DevicesIcon`, `LayoutGridIcon` (same drawing as `GridIcon`), `BookOpenIcon` and
  `UserBadgeIcon` (#48).
- `DateTimePicker`: a date and a time picker side by side with one `Date` value, replacing `<input type="datetime-local">`
  (#47).
- `Sidebar` items accept `section: true` for a group caption (a divider when collapsed), and labels that are cut off
  by the width show a tooltip. `Tooltip` gains `onlyIfTruncated` (#33).
- `Sidebar` accepts `bordered` (turn the separators off), `density` (`dense` | `default` | `comfortable`),
  `headerClassName` and `listClassName` (#32).
- `ActionMenu` items accept `icon`, shown before the label (#44).
- `CommandPalette` accepts `onQueryChange`, `loading` and `filter` for async results (with grouped `commands`), and
  `highlight` to mark matched text with `<mark>` (#43).
- `StatCard` accepts `icon`, `status` / `statusTone` (a Chip), `href` (with `linkComponent` / `linkProp`) or `onClick` to
  make the tile clickable, `disabled`, and `loading` (value placeholder with `aria-busy`) (#42).
- `Modal` accepts `fullScreenBelow` (`'sm'` | `'md'`) to fill the screen on small viewports, and its props now include
  `noValidate`, `autoComplete`, `action`, `method`, `encType`, `target` and `acceptCharset` for `as="form"` (#41).
- `Drawer` accepts `busy` (ignores Escape, backdrop and close while an action is in flight, like `Modal`) and
  `busyOverlay` (covers the body with a spinner) (#40).
- `AccordionSection`: a standalone single collapsible section (controlled with `open`, or `defaultOpen`), for pages that
  put other content between sections instead of one `Accordion` per section (#39).
- `Checkbox` accepts `description`, a muted line under the label that is linked to the input with `aria-describedby`
  (#38).
- `Chip` accepts `tone` (`default` | `success` | `warning` | `danger` | `info`) and `filled`, so it works as a coloured
  status pill (#35).
- `AppBar` accepts `embedded`, which drops its own sticky `<header>` frame so it can sit inside `AppShell`'s `header`
  without a double border or nested banners (#28).
- `AppShell` accepts `menuButtonVariant` and `menuButtonProps` (`className`, `aria-label`, ...) to customise the mobile
  menu button (#27).
- `AppShell` `sidebarCollapsedBelow="lg"` shows the inline sidebar as an icon rail between `md` and `lg`, and a
  `sidebar` render function now receives `(close, { inDrawer, collapsed })`. New `useMediaQuery` hook (#29).
- `DataGrid` `loading` shows skeleton rows in place of the data, sets `aria-busy` on the table and announces "Loading…"
  in the footer (#24).
- `DataGrid` columns accept `className`, `headerClassName`, `width`, `minWidth` and `hideBelow: 'sm' | 'md' | 'lg'`
  (hides the column on smaller screens) (#25).
- `DataGrid` `hideFooterWhenSinglePage` hides the footer (row count, page size select, pager) when every row fits on
  one page (#26).
- `Field`, `Select`, `TextArea` and `PasswordInput` accept `helperText`, shown under the field while there is no `error`
  and linked to the control with `aria-describedby` (#30).
- `Input` accepts `startAdornment` and `endAdornment` (an icon or a clear button) and pads the text to clear them (#31).

### Fixed

- Docs: the Badge page points to `Chip` (with `tone`) for status labels, and the Chip page says when to use `Badge`
  instead (#36).
- Docs: `PageLayout` needs a full-height flex column as its parent (`min-h-screen flex flex-col`); the README, the Getting
  Started page and the component docs now say so and show it (#45).
- `Card` header wraps on narrow screens, so `actions` drop below a long title / subtitle instead of squeezing the text
  into a narrow column (#37).
- `Button` / `ButtonLink` lay out as `inline-flex` with a gap, so an icon next to a label sits beside it instead of
  stacking above it (#23).
- `Pagination` buttons are 38px tall, matching the per-page `Select`, and Prev / Next share one minimum width (#34).

## [1.7.0] - 2026-10-07

### Added

- `yarn typecheck` (also run in CI, on pre-push and before publishing) and compile-time type tests.

### Changed

- The library source is now TypeScript (`.ts` / `.tsx`). The published `.d.ts` files describe every prop precisely:
  fixed choices are literal unions (`gap`, `variant`, `size`, `placement`, ...), optional props are optional, and
  callbacks, item shapes and the generic `Table` / `DataGrid` / `RadioGroup` are typed. Prop types are exported from
  `xedonium` (`import type { AccordionProps } from 'xedonium'`). TypeScript apps that relied on the old, looser types
  may see new errors where a prop was misused.

## [1.2.0] - 2026-10-06

### Added

- Unit test suite (Vitest + Testing Library) with a 90% coverage gate enforced by a pre-push hook and CI.
- CI workflow that lints and tests every push to `dev`.
- Community files: contributing guide, code of conduct, security policy, and issue and pull request templates.
