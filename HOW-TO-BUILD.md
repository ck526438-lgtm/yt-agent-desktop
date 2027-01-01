# Comment obtenir le .exe complet

Ce dépôt contient le **packaging Electron** (wrapper desktop).

Le code complet de l'agent (agents, dashboard, utils, etc.) se trouve dans le dépôt original :

https://github.com/ck526438-lgtm/youtube-automation-agent

## Méthode recommandée (la plus simple)

1. Clone le dépôt original :
```bash
git clone https://github.com/ck526438-lgtm/youtube-automation-agent.git
cd youtube-automation-agent
```

2. Ajoute les fichiers desktop de ce repo :
```bash
# Copie les fichiers Electron
mkdir electron
# Télécharge main.js et preload.js depuis ce repo yt-agent-desktop
```

Ou plus simple :

```bash
# Depuis le dossier original
git remote add desktop https://github.com/ck526438-lgtm/yt-agent-desktop.git
git fetch desktop
git checkout desktop/main -- electron/ package.json BUILD-WINDOWS.bat README-DESKTOP.md
```

3. Puis lance :
```bash
npm install
npx playwright install chromium
npm run build:win
```

## Alternative : copier tout le code ici

Tu peux aussi copier manuellement les dossiers `agents/`, `dashboard/`, `utils/`, `database/`, `index.js`, etc. depuis le repo original dans ce dépôt, puis builder.
