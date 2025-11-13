"use strict";
const electron = require("electron");
electron.contextBridge.exposeInMainWorld("electronAPI", {
  sendNotification: (title, body) => {
    electron.ipcRenderer.send("notification", { title, body });
  },
  onNavigate: (callback) => {
    electron.ipcRenderer.on("navigate", (_event, route) => callback(route));
  },
  platform: process.platform
});
