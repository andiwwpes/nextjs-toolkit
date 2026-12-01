"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Cache keys only need to be stable between the build (which warms the cache)
// and the runtime (which reads it). A 64-bit non-cryptographic hash is enough
// and avoids pulling crypto-browserify and the GraphQL parser into the client.
var fnv1a = function (input) {
    var hash = 0x811c9dc5;
    for (var i = 0; i < input.length; i++) {
        hash ^= input.charCodeAt(i);
        hash = Math.imul(hash, 0x01000193);
    }
    return hash >>> 0;
};
var djb2 = function (input) {
    var hash = 5381;
    for (var i = 0; i < input.length; i++) {
        hash = (Math.imul(hash, 33) ^ input.charCodeAt(i)) >>> 0;
    }
    return hash >>> 0;
};
var hex8 = function (value) { return ("00000000".concat(value.toString(16))).slice(-8); };
var operationName = function (query) {
    var match = query.match(/\b(?:query|mutation|subscription)\s+([A-Za-z_][A-Za-z0-9_]*)/);
    return match ? match[1] : "";
};
var getCacheKey = function (query, variables) {
    if (variables === void 0) { variables = {}; }
    // Normalise whitespace and comments so the key does not depend on formatting.
    var normalised = query.replace(/#[^\n]*/g, "").replace(/\s+/g, " ").trim();
    var payload = "".concat(normalised).concat(JSON.stringify(variables));
    var hash = "".concat(hex8(fnv1a(payload))).concat(hex8(djb2(payload)));
    return "".concat(operationName(query), "--").concat(hash);
};
exports.default = getCacheKey;
//# sourceMappingURL=getCacheKey.js.map