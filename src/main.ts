import { app, BrowserWindow, ipcMain } from 'electron';
import path from 'node:path';
import started from 'electron-squirrel-startup';

// Handle creating/removing shortcuts on Windows when installing/uninstalling.
if (started) {
  app.quit();
}

ipcMain.on('window:set-titlebar-visible', (event, visible: unknown) => {
  if (process.platform !== 'win32' || typeof visible !== 'boolean') return;

  const window = BrowserWindow.fromWebContents(event.sender);
  if (!window || window.isDestroyed()) return;

  window.setTitleBarOverlay({
    color: 'rgba(0, 0, 0, 0)',
    symbolColor: visible ? '#ffffff' : 'rgba(0, 0, 0, 0)',
    height: visible ? 32 : 0,
  });
});

app.on('web-contents-created', (_event, contents) => {
  if (contents.getType() !== 'webview') return;

  contents.setWindowOpenHandler(({ url }) => {
    let destination: URL;
    try {
      destination = new URL(url);
    } catch {
      return { action: 'deny' };
    }

    if (!['http:', 'https:'].includes(destination.protocol)) {
      return { action: 'deny' };
    }

    void contents.loadURL(destination.toString());
    return { action: 'deny' };
  });
});

const createWindow = () => {
  const windowsBuild =
    process.platform === 'win32'
      ? Number(process.getSystemVersion().split('.')[2])
      : 0;
  const supportsNativeAcrylic =
    process.platform === 'win32' && windowsBuild >= 22621;
  const usesWindowsTitleBarOverlay = process.platform === 'win32';

  // Create the browser window.
  const mainWindow = new BrowserWindow({
    width: 900,
    height: 600,
    frame: true,
    ...(usesWindowsTitleBarOverlay
      ? {
          titleBarStyle: 'hidden' as const,
          titleBarOverlay: {
            color: 'rgba(0, 0, 0, 0)',
            symbolColor: 'rgba(0, 0, 0, 0)',
            height: 0,
          },
        }
      : {}),
    transparent: false,
    backgroundColor: '#111827',
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webviewTag: true,
    },
  });

  if (supportsNativeAcrylic) {
    mainWindow.setBackgroundMaterial('acrylic');
  }

  // and load the index.html of the app.
  if (MAIN_WINDOW_VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(MAIN_WINDOW_VITE_DEV_SERVER_URL);
  } else {
    mainWindow.loadFile(
      path.join(__dirname, `../renderer/${MAIN_WINDOW_VITE_NAME}/index.html`),
    );
  }
};

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.whenReady().then(() => {
  createWindow();

  // On OS X it's common to re-create a window in the app when the
  // dock icon is clicked and there are no other windows open.
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and import them here.
