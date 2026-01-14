@echo off
REM Blog Platform - Installation Script for Windows
REM This script installs all dependencies for both backend and frontend

echo ======================================
echo Blog Platform - Installation Script
echo ======================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo X Node.js is not installed. Please install Node.js first.
    echo Download from: https://nodejs.org/
    exit /b 1
)

echo [OK] Node.js version:
node --version
echo [OK] npm version:
npm --version
echo.

REM Check if PostgreSQL is installed
where psql >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [WARNING] PostgreSQL is not installed or not in PATH.
    echo Please install PostgreSQL from: https://www.postgresql.org/download/
    echo.
)

REM Install Backend Dependencies
echo ======================================
echo Installing Backend Dependencies...
echo ======================================
cd backend
call npm install
if %ERRORLEVEL% NEQ 0 (
    echo X Failed to install backend dependencies
    exit /b 1
)
echo [OK] Backend dependencies installed successfully!
cd ..
echo.

REM Install Frontend Dependencies
echo ======================================
echo Installing Frontend Dependencies...
echo ======================================
cd frontend
call npm install
if %ERRORLEVEL% NEQ 0 (
    echo X Failed to install frontend dependencies
    exit /b 1
)
echo [OK] Frontend dependencies installed successfully!
cd ..
echo.

REM Check for Angular CLI
where ng >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ======================================
    echo Installing Angular CLI...
    echo ======================================
    call npm install -g @angular/cli@13
    if %ERRORLEVEL% NEQ 0 (
        echo X Failed to install Angular CLI
        exit /b 1
    )
    echo [OK] Angular CLI installed successfully!
    echo.
)

REM Setup environment file
echo ======================================
echo Setting up Environment File...
echo ======================================
if not exist backend\.env (
    copy backend\.env.example backend\.env
    echo [OK] Created backend\.env file
    echo [WARNING] Please edit backend\.env with your database credentials
) else (
    echo [INFO] backend\.env already exists
)
echo.

echo ======================================
echo [OK] Installation Complete!
echo ======================================
echo.
echo Next Steps:
echo 1. Setup PostgreSQL database:
echo    psql -U postgres -f database\setup.sql
echo.
echo 2. Edit backend\.env with your database credentials
echo.
echo 3. Start the backend server:
echo    cd backend
echo    npm run dev
echo.
echo 4. In a new terminal, start the frontend:
echo    cd frontend
echo    npm start
echo.
echo 5. Open http://localhost:4200 in your browser
echo.
echo For more details, see README.md or QUICKSTART.md
echo ======================================
pause

