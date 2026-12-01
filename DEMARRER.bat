@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo =============================================
echo              NEXORA - DEMARRAGE
echo =============================================
if not exist node_modules (
  echo Installation des dependances...
  call npm install
  if errorlevel 1 goto erreur
)
echo Lancement de NEXORA...
call npm run dev
goto fin
:erreur
echo Une erreur est survenue pendant l'installation.
echo Verifiez votre connexion Internet et votre installation de Node.js.
pause
:fin
