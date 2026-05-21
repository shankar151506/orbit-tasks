@echo off
cd /d "%~dp0"

where npm >nul 2>&1
if %errorlevel% neq 0 (
  set "NPM=C:\Program Files\nodejs\npm.cmd"
) else (
  set "NPM=npm"
)

if not exist "node_modules\" (
  echo Installing dependencies...
  call "%NPM%" install
  if errorlevel 1 exit /b 1
)

if not exist "prisma\dev.db" (
  echo Setting up database...
  call "%NPM%" run db:push
)

echo.
echo Starting Orbit Tasks at http://localhost:3000
echo Press Ctrl+C to stop.
echo.
call "%NPM%" run dev
