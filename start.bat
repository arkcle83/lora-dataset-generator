@echo off
echo ========================================
echo   LoRA Dataset Generator
echo   Demarrage de l'application...
echo ========================================
echo.

REM Verifier si node est installe
where node >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo [ERREUR] Node.js n'est pas installe ou n'est pas dans le PATH
    echo Telechargez Node.js depuis https://nodejs.org/
    pause
    exit /b 1
)

echo [OK] Node.js detecte
node --version
npm --version
echo.

REM Verifier si les dependances sont installees
if not exist "node_modules" (
    echo [INFO] Installation des dependances racine...
    call npm install
)

if not exist "server\node_modules" (
    echo [INFO] Installation des dependances serveur...
    cd server
    call npm install
    cd ..
)

if not exist "client\node_modules" (
    echo [INFO] Installation des dependances client...
    cd client
    call npm install
    cd ..
)

echo.
echo ========================================
echo   Lancement de l'application
echo   Backend : http://localhost:3001
echo   Frontend : http://localhost:5173
echo ========================================
echo.
echo Appuyez sur Ctrl+C pour arreter les serveurs
echo.

REM Lancer l'application
npm run dev

pause
