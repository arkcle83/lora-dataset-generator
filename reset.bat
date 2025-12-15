@echo off
echo ========================================
echo   Reinitialisation du projet
echo   (Suppression de tous les node_modules)
echo ========================================
echo.

echo [INFO] Suppression de node_modules racine...
if exist "node_modules" rmdir /s /q node_modules

echo [INFO] Suppression de node_modules serveur...
if exist "server\node_modules" rmdir /s /q server\node_modules

echo [INFO] Suppression de node_modules client...
if exist "client\node_modules" rmdir /s /q client\node_modules

echo.
echo [OK] Reinitialisation terminee !
echo.
echo Prochaines etapes :
echo   1. Executez "start.bat" pour reinstaller et lancer
echo   2. Ou executez manuellement :
echo      - npm install
echo      - npm run setup
echo      - npm run dev
echo.
pause
