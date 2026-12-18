"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorMiddleware = errorMiddleware;
function errorMiddleware(err, _req, res, _next) {
    console.error('[Error]', err.message);
    res.status(500).json({ error: 'Internal server error' });
}
//# sourceMappingURL=error.js.map