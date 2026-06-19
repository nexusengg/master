@echo off
setlocal
cd /d "%~dp0"
"%ProgramFiles%\nodejs\node.exe" ".\node_modules\vite\bin\vite.js" --configLoader runner --host 127.0.0.1 --port 3000 --strictPort
