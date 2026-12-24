@echo off
pushd "%~dp0"
where node >nul 2>nul
if errorlevel 1 goto open
node build.mjs
if errorlevel 1 (
  pause
  popd
  exit /b 1
)
:open
start "" "%~dp0index.html"
popd
