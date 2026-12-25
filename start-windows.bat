@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed. Opening the prototype without a server.
  start "" "%~dp0index.html"
) else (
  node server.js
)
pause
