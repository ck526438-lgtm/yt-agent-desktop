const { app, BrowserWindow, shell, dialog, Menu } = require('electron');
const path = require('path');
const fs = require('fs');

let mainWindow = null;
const PORT = process.env.PORT || 3456;
const HOST = '127.0.0.1';

/**
 * Returns the real root of the application code.
 * - Dev: parent of electron/
 * - Packaged: resources/app (or resources/app.asar)
 */
function getAppRoot() {
  if (app.isPackaged) {
    return path.join(process.resourcesPath, 'app.asar');
  }
  return path.join(__dirname, '..');
}

/**
 * Writable data directory (outside asar).
 * Videos, SQLite, OAuth tokens, generated API key live here.
 */
function getDataDir() {
  const dir = path.join(app.getPath('userData'), 'data');
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  return dir;
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1100,
    minHeight: 700,
    title: 'YT Agent - YouTube Automation',
    backgroundColor: '#0f0f12',
    show: false,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true
    }
  });

  const template = [
    {
      label: 'Fichier',
      submenu: [
        {
          label: 'Recharger le dashboard',
          accelerator: 'CmdOrCtrl+R',
          click: () => mainWindow?.reload()
        },
        { type: 'separator' },
        {
          label: 'Ouvrir dans le navigateur',
          click: () => shell.openExternal(`http://localhost:${PORT}`)
        },
        {
          label: 'Ouvrir le dossier des données',
          click: () => shell.openPath(getDataDir())
        },
        { type: 'separator' },
        { role: 'quit', label: 'Quitter' }
      ]
    },
    {
      label: 'Aide',
      submenu: [
        {
          label: 'Documentation originale',
          click: () => shell.openExternal('https://github.com/ck526438-lgtm/youtube-automation-agent')
        },
        {
          label: 'À propos',
          click: () => {
            dialog.showMessageBox(mainWindow, {
              type: 'info',
              title: 'YT Agent Desktop',
              message: 'YouTube Automation Agent',
              detail:
                'Version desktop (Electron)\n' +
                `Serveur local : http://localhost:${PORT}\n` +
                `Données : ${getDataDir()}\n\n` +
                'Toutes les clés API et fichiers restent sur votre machine.'
            });
          }
        }
      ]
    }
  ];
  Menu.setApplicationMenu(Menu.buildFromTemplate(template));

  const startUrl = `http://${HOST}:${PORT}`;
  const maxAttempts = 50;
  let attempts = 0;

  const tryLoad = () => {
    attempts += 1;
    mainWindow
      .loadURL(startUrl)
      .then(() => {
        mainWindow.show();
        if (process.env.NODE_ENV === 'development') {
          mainWindow.webContents.openDevTools({ mode: 'detach' });
        }
      })
      .catch(() => {
        if (attempts < maxAttempts) {
          setTimeout(tryLoad, 400);
        } else {
          dialog.showErrorBox(
            'Erreur de démarrage',
            `Le serveur local n'a pas démarré sur le port ${PORT}.\n\n` +
              'Vérifiez les logs ou lancez "npm start" dans un terminal pour voir l\'erreur exacte.'
          );
          app.quit();
        }
      });
  };

  setTimeout(tryLoad, 1000);

  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: 'deny' };
  });
}

function startAgent() {
  const appRoot = getAppRoot();
  const dataDir = getDataDir();

  // Make data directory the place where the agent writes files
  process.env.APP_DATA_ROOT = app.getPath('userData');
  process.env.DATA_DIR = dataDir;
  process.env.DATABASE_PATH = path.join(dataDir, 'hamza_agent.db');
  process.env.API_KEY_FILE = path.join(dataDir, '.api-key');
  process.env.CONFIG_DIR = path.join(app.getPath('userData'), 'config');
  process.env.LOG_DIR = path.join(app.getPath('userData'), 'logs');
  fs.mkdirSync(process.env.LOG_DIR, { recursive: true });
  if (app.isPackaged) {
    process.env.PLAYWRIGHT_BROWSERS_PATH = path.join(
      process.resourcesPath,
      'playwright-browsers'
    );
  }

  // Load .env from userData first, then from app root (dev)
  const envCandidates = [
    path.join(app.getPath('userData'), '.env'),
    path.join(appRoot, '.env'),
    path.join(path.dirname(appRoot), '.env')
  ];
  for (const envPath of envCandidates) {
    if (fs.existsSync(envPath)) {
      require('dotenv').config({ path: envPath });
      console.log('Loaded .env from', envPath);
      break;
    }
  }

  // Ensure PORT is set
  process.env.PORT = String(PORT);
  process.env.HOST = HOST;

  try {
    // Change working directory so relative paths (data/, assets, etc.) resolve correctly in dev
    if (!app.isPackaged) {
      process.chdir(appRoot);
    }

    const indexPath = path.join(appRoot, 'index.js');
    const { YouTubeAutomationAgent } = require(indexPath);
    const agent = new YouTubeAutomationAgent();

    // Override the default data path if the agent supports it
    if (agent.apiKeyPath) {
      agent.apiKeyPath = process.env.API_KEY_FILE;
    }

    agent.start().catch((err) => {
      console.error('Fatal agent error:', err);
      dialog.showErrorBox('Erreur fatale de l\'agent', err.message || String(err));
      app.quit();
    });
  } catch (err) {
    console.error('Failed to start agent:', err);
    dialog.showErrorBox(
      'Impossible de démarrer l\'agent',
      (err && err.message) +
        '\n\nAssurez-vous d\'avoir exécuté "npm install" et configuré le fichier .env.'
    );
    app.quit();
  }
}

const gotTheLock = app.requestSingleInstanceLock();
if (!gotTheLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
    }
  });

  app.whenReady().then(() => {
    startAgent();
    createWindow();
  });

  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
      app.quit();
    }
  });

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
}
