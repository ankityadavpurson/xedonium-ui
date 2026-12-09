import { createContext, useContext, useMemo, type ComponentType, type ElementType, type ReactNode } from 'react'

export interface LinkProviderProps {
	/**
	 * The link every Xedonium component renders (ButtonLink, Sidebar, Navbar, Menu items, Markdown site links ...),
	 * e.g. react-router's `Link`. A component's own `linkComponent` prop still wins.
	 */
	linkComponent?: ElementType | ComponentType<never>
	/** The destination prop of `linkComponent`, e.g. `"to"` for react-router. Default `"href"`. */
	linkProp?: string
	children?: ReactNode
}

export interface LinkSettings {
	linkComponent: ElementType
	linkProp: string
}

const DEFAULT_LINK: LinkSettings = { linkComponent: 'a', linkProp: 'href' }

const LinkContext = createContext<LinkSettings>(DEFAULT_LINK)

/**
 * Sets the router link for every Xedonium component below it, instead of passing
 * `linkComponent={Link} linkProp="to"` to every ButtonLink, Sidebar and Navbar. A nested provider overrides only
 * what it sets.
 */
const LinkProvider = ({ linkComponent, linkProp, children }: LinkProviderProps) => {
	const outer = useContext(LinkContext)
	const component = (linkComponent as ElementType | undefined) ?? outer.linkComponent
	// A new link component brings its own prop: `linkComponent={Link}` alone means `href`, not the outer `to`
	const prop = linkProp ?? (linkComponent ? 'href' : outer.linkProp)
	const value = useMemo(() => ({ linkComponent: component, linkProp: prop }), [component, prop])
	return <LinkContext.Provider value={value}>{children}</LinkContext.Provider>
}

/**
 * The link a component renders. Its own `linkComponent` / `linkProp` props win, then the nearest LinkProvider,
 * then a plain `<a href>`. Use it in your own components to follow the same setting.
 */
const useLinkComponent = (linkComponent?: ElementType | ComponentType<never>, linkProp?: string): LinkSettings => {
	const context = useContext(LinkContext)
	if (linkComponent) return { linkComponent: linkComponent as ElementType, linkProp: linkProp ?? 'href' }
	return { linkComponent: context.linkComponent, linkProp: linkProp ?? context.linkProp }
}

export { LinkProvider, useLinkComponent }
export default LinkProvider
