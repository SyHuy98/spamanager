# NT Beauty Spa - Setup Script for Windows PowerShell
# Chạy: .\setup.ps1
# Nếu bị lỗi policy: Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser

Write-Host "==================================" -ForegroundColor Cyan
Write-Host "NT Beauty Spa - Setup Script" -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""

# Kiểm tra Node.js
Write-Host "📦 Checking Node.js..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "✅ Node.js version: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Node.js chưa được cài đặt!" -ForegroundColor Red
    Write-Host "   Vui lòng cài Node.js từ: https://nodejs.org/" -ForegroundColor Yellow
    exit 1
}

# Kiểm tra npm
Write-Host "📦 Checking npm..." -ForegroundColor Yellow
try {
    $npmVersion = npm --version
    Write-Host "✅ npm version: $npmVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ npm chưa được cài đặt!" -ForegroundColor Red
    exit 1
}

# Kiểm tra MongoDB
Write-Host "📦 Checking MongoDB..." -ForegroundColor Yellow
$mongoService = Get-Service -Name MongoDB -ErrorAction SilentlyContinue
if ($null -eq $mongoService) {
    Write-Host "⚠️  MongoDB chưa được cài đặt hoặc chưa được cấu hình như service!" -ForegroundColor Yellow
    Write-Host "   Download từ: https://www.mongodb.com/try/download/community" -ForegroundColor Yellow
    $continue = Read-Host "   Bạn có muốn tiếp tục không? (y/n)"
    if ($continue -ne "y") {
        exit 1
    }
} else {
    Write-Host "✅ MongoDB service found" -ForegroundColor Green
    if ($mongoService.Status -ne "Running") {
        Write-Host "⚠️  MongoDB chưa chạy. Đang khởi động..." -ForegroundColor Yellow
        Start-Service MongoDB
        Write-Host "✅ MongoDB đã khởi động" -ForegroundColor Green
    } else {
        Write-Host "✅ MongoDB đang chạy" -ForegroundColor Green
    }
}

Write-Host ""
Write-Host "🚀 Bắt đầu cài đặt..." -ForegroundColor Cyan
Write-Host ""

# Cài đặt Backend
Write-Host "📥 Installing Backend dependencies..." -ForegroundColor Yellow
Set-Location -Path backend

if (-not (Test-Path ".env")) {
    Write-Host "📝 Creating backend .env file..." -ForegroundColor Yellow
    Copy-Item ".env.example" -Destination ".env"
    Write-Host "✅ Created backend/.env" -ForegroundColor Green
}

npm install
if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Backend dependencies installed" -ForegroundColor Green
} else {
    Write-Host "❌ Backend installation failed" -ForegroundColor Red
    Set-Location -Path ..
    exit 1
}
Set-Location -Path ..

Write-Host ""

# Cài đặt Frontend
Write-Host "📥 Installing Frontend dependencies..." -ForegroundColor Yellow
Set-Location -Path frontend

if (-not (Test-Path ".env")) {
    Write-Host "📝 Creating frontend .env file..." -ForegroundColor Yellow
    Copy-Item ".env.example" -Destination ".env"
    Write-Host "✅ Created frontend/.env" -ForegroundColor Green
}

npm install
if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Frontend dependencies installed" -ForegroundColor Green
} else {
    Write-Host "❌ Frontend installation failed" -ForegroundColor Red
    Set-Location -Path ..
    exit 1
}
Set-Location -Path ..

Write-Host ""
Write-Host "==================================" -ForegroundColor Cyan
Write-Host "✨ Setup hoàn tất!" -ForegroundColor Green
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "📝 Bước tiếp theo:" -ForegroundColor Yellow
Write-Host ""
Write-Host "1. MongoDB đã được kiểm tra/khởi động" -ForegroundColor White
Write-Host ""
Write-Host "2. Mở Terminal 1 và chạy Backend:" -ForegroundColor White
Write-Host "   cd backend" -ForegroundColor Cyan
Write-Host "   npm run dev" -ForegroundColor Cyan
Write-Host ""
Write-Host "3. Mở Terminal 2 và chạy Frontend:" -ForegroundColor White
Write-Host "   cd frontend" -ForegroundColor Cyan
Write-Host "   npm run dev" -ForegroundColor Cyan
Write-Host ""
Write-Host "4. Mở trình duyệt: http://localhost:3000" -ForegroundColor White
Write-Host ""
Write-Host "5. Tạo admin account (xem QUICK_START.md)" -ForegroundColor White
Write-Host ""
Write-Host "📖 Xem hướng dẫn chi tiết: VSCODE_SETUP.md" -ForegroundColor Yellow
Write-Host ""
