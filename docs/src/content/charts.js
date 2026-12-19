export default {
	slug: 'charts',
	label: 'Charts',
	description:
		'Dependency-free SVG charts that follow the theme. labels names the x positions; each series is { name, values, color? } with one value per label. Charts animate in when they appear and glide to the new values when their data changes (pass `animate={false}` to turn it off); users who prefer reduced motion never see the animation.',
	components: [
		{
			slug: 'linechart',
			name: 'LineChart',
			blocks: [
				{
					md: 'Shows how values change across a sequence, such as months, with one line per series. `labels` names the positions along the x axis, and each entry in `series` (`{ name, values, color? }`) has one value per label. Hover a point for its value.',
				},
				{
					example: 1,
				},
				{
					md: 'Add `smooth` for curves instead of straight segments. The curve still passes through every point and never overshoots it, so a smooth line cannot dip below the data or past the axis.',
				},
				{
					example: 2,
				},
				{
					md: 'When the data changes, the lines glide to their new positions instead of redrawing (pass `animate={false}` for an instant update).',
				},
				{
					example: 3,
				},
			],
		},
		{
			slug: 'areachart',
			name: 'AreaChart',
			blocks: [
				{
					md: 'A line chart with the area under each line filled. It takes the same props as `LineChart`, including `smooth`.',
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
			slug: 'barchart',
			name: 'BarChart',
			blocks: [
				{
					md: 'Compares values across categories with vertical bars. `labels` names the categories, and each entry in `series` (`{ name, values, color? }`) has one value per label. Several series are grouped side by side; add `stacked` to stack them.',
				},
				{
					example: 1,
				},
				{
					md: 'Charts animate in when they appear, and when the data changes the bars glide to their new height. Press the button to try it; `animate={false}` turns it off.',
				},
				{
					example: 2,
				},
			],
		},
		{
			slug: 'piechart',
			name: 'PieChart',
			blocks: [
				{
					md: 'Shows how a total splits into parts, one slice each. Pass the slices as `data`: `[{ label, value, color? }]`. Add `donut` (and optionally `center`) for a ring. Hover a slice for its label, value and share in a tooltip that follows the mouse.',
				},
				{
					example: 1,
				},
				{
					md: 'When the data changes the slices swing to their new size; the tooltip and legend always show the real values.',
				},
				{
					example: 2,
				},
			],
		},
	],
}
