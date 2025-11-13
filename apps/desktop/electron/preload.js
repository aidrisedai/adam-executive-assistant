"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const electron_1 = require("electron");
electron_1.contextBridge.exposeInMainWorld('electronAPI', {
    sendNotification: (title, body) => {
        electron_1.ipcRenderer.send('notification', { title, body });
    },
    onNavigate: (callback) => {
        electron_1.ipcRenderer.on('navigate', (_event, route) => callback(route));
    },
    platform: process.platform,
});
//# sourceMappingURL=preload.js.map