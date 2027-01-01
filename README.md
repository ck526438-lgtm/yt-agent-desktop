# YT Agent Desktop

**Version Windows (.exe) de YouTube Automation Agent**

Self-hosted AI agent that runs a YouTube channel end to end — packaged as a real desktop application with Electron.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

## Features

- Full original YT Agent pipeline (research → script → narration → video → SEO → review → publish → analytics)
- Native **Windows .exe** (NSIS installer + portable)
- Dashboard opens automatically in a desktop window
- All API keys, media and data stay on your machine
- Single-instance lock, proper data directory, French menu

## Quick start (developers)

```bash
git clone https://github.com/ck526438-lgtm/yt-agent-desktop.git
cd yt-agent-desktop
npm install
npx playwright install chromium
cp .env.example .env
# Edit .env with your API keys
npm run electron
```

## Build the Windows EXE

On a **Windows** machine with Node.js 18+:

```bash
# Option 1 – double-click
BUILD-WINDOWS.bat

# Option 2 – terminal
npm install
npm run build:win
```

The build installs Chromium for Playwright and bundles it with the app.
Output appears in `dist/`:

| File | Description |
|------|-------------|
| `YT-Agent-*-win-x64.exe` | NSIS installer (recommended) |
| `YT-Agent-*-portable.exe` | Portable version (no install) |

## Configuration

Copy `.env.example` → `.env` and fill at least:

- One text AI key (`GEMINI_API_KEY` recommended – free tier)
- YouTube OAuth (done via the in-app walkthrough)

See the full list of options in `.env.example`.

## Project structure

```
yt-agent-desktop/
├── electron/
│   ├── main.js          # Electron entry – starts server + window
│   └── preload.js
├── index.js             # Original YT Agent server
├── dashboard/           # Web UI
├── agents/              # AI agents
├── BUILD-WINDOWS.bat    # One-click Windows build
├── package.json         # electron-builder config
└── README-DESKTOP.md    # Detailed French guide
```

## Original project

This is a desktop packaging of the excellent [youtube-automation-agent](https://github.com/ck526438-lgtm/youtube-automation-agent).

All core logic, agents and features come from the upstream project (MIT).

## License

MIT
