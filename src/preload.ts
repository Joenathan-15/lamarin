import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('titleBarOverlay', {
  setVisible: (visible: boolean) =>
    ipcRenderer.send('window:set-titlebar-visible', visible),
});
