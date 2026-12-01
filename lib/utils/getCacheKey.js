"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Cache keys only need to be stable between the build (which warms the cache)
// and the runtime (which reads it). A 64-bit non-cryptographic hash is enough
// and avoids pulling crypto-browserify and the GraphQL parser into the client.
const fnv1a = (input) => {
    let hash = 0x811c9dc5;
    for (let i = 0; i < input.length; i++) {
        hash ^= input.charCodeAt(i);
        hash = Math.imul(hash, 0x01000193);
    }
    return hash >>> 0;
};
const djb2 = (input) => {
    let hash = 5381;
    for (let i = 0; i < input.length; i++) {
        hash = (Math.imul(hash, 33) ^ input.charCodeAt(i)) >>> 0;
    }
    return hash >>> 0;
};
const hex8 = (value) => (`00000000${value.toString(16)}`).slice(-8);
const operationName = (query) => {
    const match = query.match(/\b(?:query|mutation|subscription)\s+([A-Za-z_][A-Za-z0-9_]*)/);
    return match ? match[1] : ``;
};
const getCacheKey = (query, variables = {}) => {
    // Normalise whitespace and comments so the key does not depend on formatting.
    const normalised = query.replace(/#[^\n]*/g, ``).replace(/\s+/g, ` `).trim();
    const payload = `${normalised}${JSON.stringify(variables)}`;
    const hash = `${hex8(fnv1a(payload))}${hex8(djb2(payload))}`;
    return `${operationName(query)}--${hash}`;
};
exports.default = getCacheKey;
//# sourceMappingURL=getCacheKey.js.map