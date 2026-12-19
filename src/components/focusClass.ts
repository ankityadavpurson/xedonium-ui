/*
 * Keyboard focus indicators, shared by the components so they all look alike: a thin line on the edge of the control, over
 * its border, as if the border lit up. `--xd-focus-width` (1px, see styles.css) sets how thick it is and
 * `--color-app-primary` its colour. They are outlines, so they also show in Windows high contrast mode, and they lie inside
 * the control, so nothing can clip them.
 *
 * Which one to use:
 * - `focusEdge`: the default. Same as the base `:focus-visible` style.
 * - `focusInset`: added to it on a control that is filled or already has a strong border, where a line on the edge would not show.
 * - `focusText`: text without a box or padding of its own, such as a link. The gap keeps the line off the letters.
 * - `focusCurrent`: added to one of those on a coloured surface, where the primary colour may not stand out.
 * - `focusField`: form fields. Like `focusEdge`, but also after a click.
 *
 * Do not add `outline-none` next to them: in Tailwind v4 it also turns off `focus-visible:outline`.
 */

/** Line on the edge of the element, over its border. */
export const focusEdge =
	'focus-visible:outline focus-visible:outline-[length:var(--xd-focus-width,1px)] focus-visible:outline-offset-[calc(var(--xd-focus-width,1px)*-1)] focus-visible:outline-app-primary'

/** `focusEdge` on a part of the focused `group`. */
export const focusEdgeGroup =
	'group-focus-visible:outline group-focus-visible:outline-[length:var(--xd-focus-width,1px)] group-focus-visible:outline-offset-[calc(var(--xd-focus-width,1px)*-1)] group-focus-visible:outline-app-primary'

/** `focusEdge` on the box drawn for a hidden `peer` input before it. */
export const focusEdgePeer =
	'peer-focus-visible:outline peer-focus-visible:outline-[length:var(--xd-focus-width,1px)] peer-focus-visible:outline-offset-[calc(var(--xd-focus-width,1px)*-1)] peer-focus-visible:outline-app-primary'

/** Line with a 2px gap around it, for text. */
export const focusText =
	'focus-visible:outline focus-visible:outline-[length:var(--xd-focus-width,1px)] focus-visible:outline-offset-2 focus-visible:outline-app-primary'

/** `focusText` for a small filled box (a checked Switch) in the focused `group`, too small for a line inside. */
export const focusGapGroup =
	'group-focus-visible:outline group-focus-visible:outline-[length:var(--xd-focus-width,1px)] group-focus-visible:outline-offset-2 group-focus-visible:outline-app-primary'

/** The same for a checked box after its hidden `peer` input. */
export const focusGapPeer =
	'peer-focus-visible:outline peer-focus-visible:outline-[length:var(--xd-focus-width,1px)] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-app-primary'

/** Draws the line in the text colour. */
export const focusCurrent = 'focus-visible:!outline-current'

/** Moves the line 2px inside the element and draws it in the text colour. */
export const focusInset =
	'focus-visible:!outline-offset-[calc(var(--xd-focus-width,1px)*-1_-_2px)] focus-visible:!outline-current'

/** Moves the line just outside the element, onto the border that its container draws around it. */
export const focusOver = 'focus-visible:!outline-offset-0'

/** Form fields. */
export const focusField =
	'focus:border-app-primary focus:outline focus:outline-[length:var(--xd-focus-width,1px)] focus:outline-offset-[calc(var(--xd-focus-width,1px)*-1)] focus:outline-app-primary'

/** The same for a box that holds the focused input. */
export const focusFieldWithin =
	'focus-within:border-app-primary focus-within:outline focus-within:outline-[length:var(--xd-focus-width,1px)] focus-within:outline-offset-[calc(var(--xd-focus-width,1px)*-1)] focus-within:outline-app-primary'
