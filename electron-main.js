const { app, BrowserWindow, session } = require('electron');
const path = require('path');
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');
function createMainWindow() {
const win = new BrowserWindow({
width: 460,
height: 850,
minWidth: 380,
minHeight: 680,
title: 'DJ GOP Ovidiu Studio',
backgroundColor: '#090b12',
autoHideMenuBar: true,
icon: path.join(__dirname, 'android-icons', 'ic_launcher_xxxhdpi.png'),
webPreferences: {
nodeIntegration: false,
contextIsolation: true,
backgroundThrottling: false
}
});
session.defaultSession.setPermissionRequestHandler((webContents, permission, callback) => {
callback(true);
});
win.loadFile(path.join(__dirname, 'www', 'index.html'));
}
app.whenReady().then(() => {
createMainWindow();
app.on('activate', () => {
if (BrowserWindow.getAllWindows().length === 0) createMainWindow();
});
});
app.on('window-all-closed', () => {
if (process.platform !== 'darwin') app.quit();
});
