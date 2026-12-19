export default {
	slug: 'feedback',
	label: 'Feedback',
	description: 'Messages, progress and loading states.',
	components: [
		{
			slug: 'alert',
			name: 'Alert',
			blocks: [
				{
					md: 'An inline message that stays on the page, such as a warning above a form. `tone` is `info`, `success`, `warning` or `danger`. `onClose` makes it dismissible.',
				},
				{
					example: 1,
				},
				{
					md: '**Solid.** The default `variant="soft"` tints the background, so whatever is behind the alert shows through. `variant="solid"` is opaque (the same colors as `Toast`), which keeps it readable over an image or a pattern.',
				},
				{
					example: 2,
				},
			],
		},
		{
			slug: 'progress',
			name: 'Progress',
			blocks: [
				{
					md: 'Shows how far along a task is, or that it is still running.\n\n**Linear.** `variant="linear"` (the default) draws a bar: `value` is 0-100, `showValue` prints the percentage beside the label and `label` goes above. Without a `value` the bar slides back and forth; `size` does not apply.',
				},
				{
					example: 1,
				},
				{
					md: '**Circular.** `variant="circular"` draws a ring instead of a bar: `size` is `sm`, `md` or `lg`, `showValue` prints the percentage in the middle and `label` goes underneath. Without a `value` the ring spins.',
				},
				{
					example: 2,
				},
			],
		},
		{
			slug: 'skeleton',
			name: 'Skeleton',
			blocks: [
				{
					md: 'A pulsing placeholder in the shape of content that is still loading. Size it with classes in `className`, such as `h-4 w-40`. `circle` makes it round, for an avatar, and `lines` draws a paragraph with that many lines of text. It is hidden from screen readers.',
				},
				{
					example: 1,
				},
			],
		},
		{
			slug: 'loaders',
			name: 'Loaders',
			blocks: [
				{
					md: '`Loader` is the loading indicator, in seven styles chosen with `variant`: the spinning `fan` with its label underneath (the default, built on `FanFavicon`), a circular `spinner`, text loaders (`dots` and `shimmer`) and spinner-with-text layouts (`inline`, `stacked`, `card`). It is a polite live region (`role="status"`): the `spinner`, which shows no text, reads its `label` to screen readers only.',
				},
				{
					example: 1,
				},
				{
					md: '`size` is `sm`, `md` or `lg`.',
				},
				{
					example: 2,
				},
				{
					md: 'Pass `icon` to use your own mark instead of the built-in fan or ring: an emoji, an image URL or path (including an `.svg` file or a `data:` URI), or an element such as an inline `<svg>`. It is sized to the loader and animated by `iconMotion` (`spin`, `pulse`, `bounce` or `none`). `dots` and `shimmer` have no mark, so they ignore it.',
				},
				{
					example: 3,
				},
			],
		},
		{
			slug: 'loading-screen',
			name: 'LoadingScreen',
			blocks: [
				{
					md: 'Full-page centered `Loader`: use it while a whole page (or the app) is loading. It takes the same `variant`, `size`, `label` and `description` as [Loader](/components/feedback/loaders) and shows the fan by default.\n\nIt fills the space of its parent, so give it a full-height container; the example below shows it inside a fixed-height box.',
				},
				{
					example: 1,
				},
				{
					md: 'To see it the way your users will, open it as a whole page:',
				},
				{
					custom: 'full-page-preview',
				},
			],
		},
	],
}
