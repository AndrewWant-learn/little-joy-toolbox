@echo off
pushd "%~dp0"
node build.mjs
if errorlevel 1 (
  pause
  popd
  exit /b 1
)
start "" "%~dp0index.html"
popd
