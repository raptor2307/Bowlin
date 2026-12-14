@echo off
cd /d "%~dp0"
if exist ".tools\node-v22.16.0-win-x64\node.exe" set "PATH=%CD%\.tools\node-v22.16.0-win-x64;%PATH%"
if not exist "node_modules\.bin\vite.cmd" (
  call npm ci
  if errorlevel 1 exit /b 1
)
call npm run dev -- --open
