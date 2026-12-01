@echo off
cd /d "%~dp0"
set "SDL_AUDIODRIVER=directsound"
if not exist "%~dp0save" mkdir "%~dp0save"
start "" "%~dp0sm64coopdx.exe" --skip-intro --skip-update-check --no-discord --savepath "%~dp0save" --server 0
