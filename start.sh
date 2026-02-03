#!/bin/bash

echo "🚀 Starting AI-Powered Bill Management System..."
echo ""

# Check Node.js installation
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed or not in PATH"
    echo "Please install Node.js from https://nodejs.org/"
    read -p "Press Enter to exit"
    exit 1
fi

NODE_VERSION=$(node --version)
echo "✅ Node.js version: $NODE_VERSION"

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ package.json not found. Please run this script from the project root directory."
    read -p "Press Enter to exit"
    exit 1
fi

echo "🔧 Installing dependencies if needed..."
npm install --silent

echo "🌐 Starting development servers..."
echo "Frontend will be available at: http://localhost:3000"
echo "Backend will be available at: http://localhost:5000"
echo ""
echo "Press Ctrl+C to stop the servers"
echo ""

# Start the application
npm run dev