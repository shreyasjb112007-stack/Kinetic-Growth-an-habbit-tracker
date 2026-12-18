"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const auth_1 = __importDefault(require("./routes/auth"));
const habits_1 = __importDefault(require("./routes/habits"));
const logs_1 = __importDefault(require("./routes/logs"));
const stats_1 = __importDefault(require("./routes/stats"));
const dashboard_1 = __importDefault(require("./routes/dashboard"));
const recommendations_1 = __importDefault(require("./routes/recommendations"));
const moments_1 = __importDefault(require("./routes/moments"));
const error_1 = require("./middleware/error");
const app = (0, express_1.default)();
const PORT = process.env.PORT || 3001;
// ─── Middleware ──────────────────────────────────────────────────────────────
app.use((0, cors_1.default)({ origin: process.env.FRONTEND_URL || 'http://localhost:5173' }));
app.use(express_1.default.json());
// ─── Routes ──────────────────────────────────────────────────────────────────
app.use('/auth', auth_1.default);
app.use('/habits', habits_1.default);
app.use('/habits', logs_1.default); // POST /habits/:id/log
app.use('/habits', stats_1.default); // GET  /habits/:id/stats
app.use('/dashboard', dashboard_1.default);
app.use('/recommendations', recommendations_1.default);
app.use('/moments', moments_1.default);
// Health check
app.get('/health', (_req, res) => res.json({ status: 'ok', app: 'Kinetic Growth API' }));
// ─── Error handler ───────────────────────────────────────────────────────────
app.use(error_1.errorMiddleware);
app.listen(PORT, () => {
    console.log(`🚀 Kinetic Growth API running on http://localhost:${PORT}`);
});
exports.default = app;
//# sourceMappingURL=index.js.map