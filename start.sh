#!/bin/bash

# Vamsi FoodExpress - Start Script
# This script starts both backend and frontend servers

echo "Starting Vamsi FoodExpress..."

# Start backend in background
echo "Starting backend..."
cd backend
./mvnw spring-boot:run > ../backend.log 2>&1 &
BACKEND_PID=$!
cd ..

# Wait for backend to start
echo "Waiting for backend to start..."
sleep 15

# Start frontend in background
echo "Starting frontend..."
cd frontend
npm start > ../frontend.log 2>&1 &
FRONTEND_PID=$!
cd ..

echo "==================================="
echo "Vamsi FoodExpress is running!"
echo "==================================="
echo "Backend PID: $BACKEND_PID"
echo "Frontend PID: $FRONTEND_PID"
echo ""
echo "Backend running on port 8080"
echo "Frontend running on port 3000"
echo ""
echo "Press Ctrl+C to stop both servers"
echo "==================================="

# Function to cleanup on exit
cleanup() {
    echo ""
    echo "Stopping servers..."
    kill $BACKEND_PID 2>/dev/null
    kill $FRONTEND_PID 2>/dev/null
    echo "Servers stopped."
    exit 0
}

# Trap Ctrl+C
trap cleanup SIGINT SIGTERM

# Wait for both processes
wait $BACKEND_PID $FRONTEND_PID
