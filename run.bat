@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo Dang mo EngDaily tai http://localhost:8765 ...
echo (Giu cua so nay mo trong khi hoc. Dong cua so de tat app.)
start "" http://localhost:8765/index.html
python -m http.server 8765
if errorlevel 1 py -m http.server 8765
pause
