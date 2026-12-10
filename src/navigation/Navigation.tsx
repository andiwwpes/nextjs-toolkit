import React from "react"
import { NextRouter } from "next/router"
import createNavigationUtils from "./utils"
import { PageInterface } from "./utils"
import linkify from "../utils/linkify"


export interface NavState<T> {
    current: boolean
    linkingMode: "current" | "section" | "link"
    level: number
    first: boolean
    last: boolean
    even: boolean
    odd: boolean
    pos: number
    key: number | string
    hasChildren: boolean
    children: Array<T>
    slug: string
}

interface Props<T extends PageInterface> {
    router: NextRouter
    items: Array<T>
    children: (child: T, state: NavState<T>) => React.ReactNode
}

const Navigation = <T extends PageInterface>({ router, items, children }: Props<T>): React.ReactElement => {
    const { asPath } = router
    const { isSection, hasChildren, getChildren } = createNavigationUtils<T>()
    const navItems = items.map((page, i) => {
        const link = linkify(page.link)
        // Shallow copy so props are not mutated; the linkified value is still
        // what consumers receive.
        const navPage = { ...page, link }
        const current = link === asPath
        const section = isSection(navPage, asPath)
        const pos = i + 1
        const state: NavState<T> = {
            current, 
            linkingMode: current ? `current` : (section ? `section` : `link`),
            pos: pos + 1,
            even: pos % 2 === 0,
            odd: pos % 2 === 1,
            first: pos === 1,
            last: pos === items.length,
            // todo: not a great heuristic. Maybe get this from the API
            level: link.split(`/`).length,
            key: page.hashID ?? page.id,
            hasChildren: hasChildren(navPage),
            children: getChildren(navPage),
            slug: link.replace(/^\/|\/$/, ``)
        }
        if (!state.key) {
            console.warn(`
Found a nav item with no key property defined. Did you forget to add id or hashID to your GrpahQL query?
`)
        }
        return children(navPage, state)
    })
    return <>{navItems}</>
}

export default Navigation