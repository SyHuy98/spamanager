#!/bin/bash

# NT Beauty Spa - Setup Script for macOS/Linux
# Chạy: chmod +x setup.sh && ./setup.sh

echo "=================================="
echo "NT Beauty Spa - Setup Script"
echo "=================================="
echo ""

# Kiểm tra Node.js
echo "📦 Checking Node.js..."
if ! command -v node &> /dev/null; then
    echo "❌ Node.js chưa được cài đặt!"
    echo "   Vui lòng cài Node.js từ: https://nodejs.org/"
    exit 1
fi
echo "✅ Node.js version: $(node -v)"

# Kiểm tra npm
echo "📦 Checking npm..."
if ! command -v npm &> /dev/null; then
    echo "❌ npm chưa được cài đặt!"
    exit 1
fi
echo "✅ npm version: $(npm -v)"

# Kiểm tra MongoDB
echo "📦 Checking MongoDB..."
if ! command -v mongod &> /dev/null; then
    echo "⚠️  MongoDB chưa được cài đặt!"
    echo "   macOS: brew install mongodb-community"
    echo "   Linux: sudo apt-get install mongodb-org"
    read -p "   Bạn có muốn tiếp tục không? (y/n) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 1
    fi
else
    echo "✅ MongoDB đã cài đặt"
fi

echo ""
echo "🚀 Bắt đầu cài đặt..."
echo ""

# Cài đặt Backend
echo "📥 Installing Backend dependencies..."
cd backend
if [ ! -f ".env" ]; then
    echo "📝 Creating backend .env file..."
    cp .env.example .env
    echo "✅ Created backend/.env"
fi
npm install
if [ $? -eq 0 ]; then
    echo "✅ Backend dependencies installed"
else
    echo "❌ Backend installation failed"
    exit 1
fi
cd ..

echo ""

# Cài đặt Frontend
echo "📥 Installing Frontend dependencies..."
cd frontend
if [ ! -f ".env" ]; then
    echo "📝 Creating frontend .env file..."
    cp .env.example .env
    echo "✅ Created frontend/.env"
fi
npm install
if [ $? -eq 0 ]; then
    echo "✅ Frontend dependencies installed"
else
    echo "❌ Frontend installation failed"
    exit 1
fi
cd ..

echo ""
echo "=================================="
echo "✨ Setup hoàn tất!"
echo "=================================="
echo ""
echo "📝 Bước tiếp theo:"
echo ""
echo "1. Khởi động MongoDB (nếu chưa chạy):"
echo "   macOS: brew services start mongodb-community"
echo "   Linux: sudo systemctl start mongod"
echo ""
echo "2. Chạy Backend (Terminal 1):"
echo "   cd backend && npm run dev"
echo ""
echo "3. Chạy Frontend (Terminal 2):"
echo "   cd frontend && npm run dev"
echo ""
echo "4. Mở trình duyệt: http://localhost:3000"
echo ""
echo "5. Tạo admin account (xem QUICK_START.md)"
echo ""
echo "📖 Xem hướng dẫn chi tiết: VSCODE_SETUP.md"
echo ""
