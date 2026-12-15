@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo ==========================================================
echo   EngDaily - mo tren dien thoai (cung mang Wi-Fi voi may tinh)
echo ==========================================================
echo.
echo Tren dien thoai, mo Chrome va go mot trong cac dia chi duoi day:
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /c:"IPv4"') do (
  for /f "tokens=* delims= " %%b in ("%%a") do echo     http://%%b:8765
)
echo.
echo Neu Windows hoi cho phep Python truy cap mang, hay bam "Allow".
echo Giu cua so nay mo trong khi hoc. Dong cua so de tat app.
echo.
python -m http.server 8765 --bind 0.0.0.0
if errorlevel 1 py -m http.server 8765 --bind 0.0.0.0
pause
