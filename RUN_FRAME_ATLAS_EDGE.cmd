@echo off
setlocal
cd /d "%~dp0" || exit /b 1
call node --version >nul 2>&1 || (echo Node.js is required to run FRAME ATLAS. & pause & exit /b 1)
call node --preserve-symlinks-main local-preview-server.js %*
if errorlevel 1 (echo FRAME ATLAS preview failed. See the error above. & pause & exit /b 1)
