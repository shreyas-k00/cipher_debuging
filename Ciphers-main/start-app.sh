#!/bin/bash

echo "Starting Cipher App..."
echo ""

# Start backend server
echo "Starting Flask backend server on port 5000..."
cd backend
python server.py &
BACKEND_PID=$!
cd ..

# Wait for backend to start
sleep 3

# Start React frontend
echo "Starting React frontend on port 3000..."
npm start &
FRONTEND_PID=$!

echo ""
echo "================================"
echo "Cipher App is running!"
echo "Frontend: http://localhost:3000"
echo "Backend: http://localhost:5000"
echo "================================"
echo ""
echo "Press Ctrl+C to stop both servers"

# Wait for Ctrl+C
trap "kill $BACKEND_PID $FRONTEND_PID; exit" INT
wait
