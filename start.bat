@echo off
REM Vamsi FoodExpress - Start Script for Windows
REM This script starts both backend and frontend servers

echo Starting Vamsi FoodExpress...

REM Start backend in background
echo Starting backend...
cd backend
start "Backend" cmd /k "mvnw.cmd spring-boot:run"
cd ..

REM Wait for backend to start
echo Waiting for backend to start...
timeout /t 15 /nobreak

REM Start frontend in background
echo Starting frontend...
cd frontend
start "Frontend" cmd /k "npm start"
cd ..

echo ===================================
echo Vamsi FoodExpress is running!
echo ===================================
echo Backend running on port 8080
echo Frontend running on port 3000
echo ===================================
echo Close the backend and frontend windows to stop the servers
echo ===================================
