# YT Agent Desktop (Windows EXE)

Version desktop de **YouTube Automation Agent** empaquetée avec Electron.

## Ce que ça fait

- Lance le serveur Node.js local (port 3456)
- Ouvre automatiquement une fenêtre avec le dashboard
- Toutes les clés API, vidéos et données restent sur **votre machine**
- Génère un **installeur .exe** (NSIS) + une version **portable**

## Prérequis (sur Windows)

1. **Node.js 18+** → https://nodejs.org
2. **Git** (optionnel mais recommandé)
3. Compte Google + clés API (Gemini / OpenAI / OpenRouter…)

## Installation rapide

```bash
# 1. Cloner ou copier ce dossier
cd yt-agent-desktop

# 2. Installer les dépendances (peut prendre plusieurs minutes)
npm install

# 3. Installer Chromium pour Playwright (nécessaire pour les slides)
npx playwright install chromium

# 4. Configurer les clés
copy .env.example .env
# Puis éditez .env avec vos vraies clés API

# 5. Lancer en mode développement (fenêtre Electron)
npm run electron
```

## Créer le fichier .exe (build Windows)

Sur une machine **Windows** :

```bash
# Build complet (installeur + portable)
npm run build:win
```

Cette commande installe Chromium pour Playwright et l'inclut avec l'application.

Les fichiers apparaîtront dans le dossier `dist/` :

| Fichier | Description |
|---------|-------------|
| `YT-Agent-1.0.0-win-x64.exe` | Installeur NSIS (recommandé) |
| `YT-Agent-1.0.0-portable.exe` | Version portable (pas d’installation) |

### Options de build

```bash
# Seulement le dossier décompressé (plus rapide pour tester)
npm run build:win:dir

# Build pour Linux (AppImage)
npx electron-builder --linux
```

## Première utilisation

1. Lancez **YT Agent**
2. La fenêtre s’ouvre sur le dashboard
3. Cliquez sur **Setup / Walkthrough** pour connecter :
   - YouTube (OAuth Google)
   - Au moins un provider texte (Gemini gratuit recommandé)
4. Testez la production readiness
5. Créez votre première vidéo

## Structure importante

```
yt-agent-desktop/
├── electron/
│   ├── main.js          ← Point d’entrée Electron
│   └── preload.js
├── index.js             ← Le serveur original
├── dashboard/           ← Interface web
├── agents/              ← Les agents IA
├── .env                 ← Vos clés (ne jamais commit)
├── package.json         ← Config Electron + electron-builder
└── dist/                ← Les .exe générés
```

## Notes importantes

- **Taille** : le package final fait facilement **300-600 Mo** à cause de Chromium (Playwright) + FFmpeg + modules natifs.
- **Antivirus** : certains antivirus peuvent signaler les .exe Electron non signés. C’est normal pour un build personnel. Vous pouvez signer le binaire plus tard avec un certificat.
- **Données** : les vidéos, la base SQLite et les tokens OAuth sont stockés dans le dossier `data/` à côté de l’application.
- **Port** : par défaut 3456. Changez-le dans `.env` si besoin (`PORT=xxxx`).

## Dépannage

| Problème | Solution |
|----------|----------|
| Fenêtre blanche / timeout | Vérifiez que le port 3456 est libre. Lancez `npm start` dans un terminal pour voir les erreurs. |
| Playwright / Chromium manquant | `npx playwright install chromium` |
| Erreur sqlite3 / sharp | `npm rebuild` ou réinstallez les modules |
| Clés API non lues | Vérifiez que le fichier `.env` est bien à la racine du projet |

## Licence

MIT (même licence que le projet original)
