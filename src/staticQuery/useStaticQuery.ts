import { useContext } from "react"
import { StaticQueryContext } from "./StaticQueryContext"
import getCacheKey from "../utils/getCacheKey"

const keyCache = new Map<string, string | null>()

const getMemoizedCacheKey = (query: string): string | null => {
    if (!keyCache.has(query)) {
        keyCache.set(query, getCacheKey(query))
    }

    return keyCache.get(query) ?? null
}

interface StaticQueryResult<T> {
    [key: string]: T
}
const useStaticQuery = <T>(gqlQuery: string): StaticQueryResult<T> | null => {
    const staticQueries = useContext(StaticQueryContext)
    const cacheKey = getMemoizedCacheKey(gqlQuery)
    if (cacheKey) {
        const result = staticQueries![cacheKey] ?? null as StaticQueryResult<T> | null
        
        return result
    }

    return null
}


export default useStaticQuery
