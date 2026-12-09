const { app, BrowserWindow, shell, Menu } = require('electron');
const path = require('path');

app.setName('E-Gampong Aceh');
if (process.platform === 'win32') {
  app.setAppUserModelId('id.egampong.aceh.desktop');
}

// Single-instance lock: mencegah aplikasi terbuka ganda & menjaga database lokal aman
const gotTheLock = app.requestSingleInstanceLock();
if (!gotTheLock) {
  app.quit();
} else {
  let mainWindow = null;

  app.on('second-instance', () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
    }
  });

  function createWindow() {
    mainWindow = new BrowserWindow({
      width: 1280,
      height: 840,
      minWidth: 900,
      minHeight: 620,
      show: false,
      backgroundColor: '#042f2e',
      title: 'E-Gampong Aceh — Sistem Administrasi Gampong',
      icon: path.join(__dirname, 'build', process.platform === 'win32' ? 'icon.ico' : 'icon.png'),
      autoHideMenuBar: true,
      webPreferences: {
        nodeIntegration: false,
        contextIsolation: true,
        sandbox: true,
        spellcheck: false,
        webSecurity: false
      }
    });

    Menu.setApplicationMenu(null);
    mainWindow.loadFile(path.join(__dirname, 'app', 'index.html'));

    mainWindow.once('ready-to-show', () => {
      mainWindow.show();
    });

    // Buka tautan eksternal (WhatsApp, telepon, email) di aplikasi sistem; izinkan popup Firebase Auth
    mainWindow.webContents.setWindowOpenHandler(({ url }) => {
      if (url.startsWith('https://wa.me/') || url.startsWith('mailto:') || url.startsWith('tel:')) {
        shell.openExternal(url);
        return { action: 'deny' };
      }
      return { action: 'allow' };
    });

    mainWindow.on('closed', () => {
      mainWindow = null;
    });
  }

  app.whenReady().then(() => {
    createWindow();
    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
  });

  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
  });
}
