# Construire le .exe Windows

Ce dépôt contient le code complet de l'agent et son application desktop Electron.
Depuis Windows avec Node.js 18 ou plus récent :

```bash
npm install
npm run build:win
```

Le build installe Chromium pour Playwright et l'inclut avec l'application. Le
programme d'installation et l'exécutable portable apparaissent dans `dist/`.
Pour lancer l'application en développement, configurez `.env` à partir de
`.env.example`, puis exécutez `npm run electron`.
