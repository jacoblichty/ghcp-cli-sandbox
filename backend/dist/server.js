"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const path_1 = __importDefault(require("path"));
const app = (0, express_1.default)();
const PORT = process.env['PORT'] ? parseInt(process.env['PORT'], 10) : 3000;
const STATIC_DIR = path_1.default.resolve(__dirname, '../../frontend/public');
app.use(express_1.default.static(STATIC_DIR));
// Fall back to index.html for any unmatched route (SPA-style fallback)
app.get('*', (_req, res) => {
    res.sendFile(path_1.default.join(STATIC_DIR, 'index.html'));
});
app.listen(PORT, () => {
    console.log(`Smash Pilot server listening on http://localhost:${PORT}`);
});
//# sourceMappingURL=server.js.map