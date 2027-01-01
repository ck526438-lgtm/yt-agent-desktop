@echo off
echo ========================================
echo   YT Agent - Build Windows EXE
echo ========================================
echo.

where node >nul 2>nul
if %errorlevel% neq 0 (
  echo [ERREUR] Node.js n'est pas installe.
  echo Telechargez-le sur https://nodejs.org
  pause
  exit /b 1
)

echo [1/4] Installation des dependances...
call npm install
if %errorlevel% neq 0 (
  echo Echec de npm install
  pause
  exit /b 1
)

echo.
echo [2/4] Installation de Chromium (Playwright)...
call npx playwright install chromium
if %errorlevel% neq 0 (
  echo Attention: Playwright a echoue. Les slides peuvent ne pas fonctionner.
)

echo.
echo [3/4] Verification du fichier .env...
if not exist .env (
  copy .env.example .env
  echo Fichier .env cree a partir de .env.example
  echo IMPORTANT: Editez .env et ajoutez vos cles API avant d'utiliser l'application.
)

echo.
echo [4/4] Construction de l'EXE (cela peut prendre 5-15 minutes)...
call npm run build:win

echo.
echo ========================================
if exist dist\*.exe (
  echo SUCCES ! Les fichiers se trouvent dans le dossier "dist"
  dir /b dist\*.exe
) else (
  echo Le build a peut-etre echoue. Verifiez les messages ci-dessus.
)
echo ========================================
pause
