// This file exists in case you want to expose safe APIs in the future.
const { contextBridge } = require('electron');

contextBridge.exposeInMainWorld('electronBridge', {
  ping: () => 'pong'
});
