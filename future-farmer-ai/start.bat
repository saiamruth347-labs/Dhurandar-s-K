@echo off
set PATH=C:\Program Files\nodejs;%PATH%
cd /d "%~dp0"
if exist node_modules rmdir /s /q node_modules
call npm install
if %errorlevel% neq 0 (
    echo.
    echo Installation failed! Please check the error above.
    pause
    exit /b 1
)
echo.
echo Installation complete! Starting development server...
echo.
call npm run dev
