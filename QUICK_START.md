# Quick Start Guide - NT Beauty Spa

Hướng dẫn nhanh để chạy project trong 5 phút!

## Điều kiện tiên quyết
- ✅ Node.js v16+ đã cài
- ✅ MongoDB đã cài và đang chạy
- ✅ VSCode hoặc terminal

## Các lệnh chạy nhanh

### 1. Clone và cài đặt (chỉ làm 1 lần)

```bash
# Clone repository
git clone <your-repo-url>
cd spamanager

# Cài đặt Backend
cd backend
npm install
cp .env.example .env
# Sửa file .env nếu cần

# Cài đặt Frontend
cd ../frontend
npm install
cp .env.example .env
# Sửa file .env nếu cần

cd ..
```

### 2. Chạy ứng dụng (mỗi lần sử dụng)

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

**Mở trình duyệt:** http://localhost:3000

### 3. Tạo admin account (chỉ làm 1 lần)

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Admin","email":"admin@ntbeautyspa.com","password":"admin123456","phone":"0901234567","role":"admin"}'
```

### 4. Đăng nhập

- Email: `admin@ntbeautyspa.com`
- Password: `admin123456`

## Lỗi thường gặp

### MongoDB không chạy
```bash
# Windows
net start MongoDB

# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

### Port đã được sử dụng
```bash
# Đổi port trong .env files
# Backend: PORT=5001
# Frontend: VITE_API_URL=http://localhost:5001/api
```

### Cannot find module
```bash
# Cài lại dependencies
rm -rf node_modules package-lock.json
npm install
```

## Cấu trúc project

```
spamanager/
├── backend/          # API Server (port 5000)
│   ├── src/
│   └── package.json
├── frontend/         # React App (port 3000)
│   ├── src/
│   └── package.json
└── README.md
```

## File quan trọng

- `backend/.env` - Cấu hình backend (MongoDB, JWT secret)
- `frontend/.env` - Cấu hình frontend (API URL)
- `backend/src/server.js` - Entry point backend
- `frontend/src/main.jsx` - Entry point frontend

## Scripts hữu ích

### Backend
```bash
npm run dev      # Chạy development với nodemon
npm start        # Chạy production
```

### Frontend
```bash
npm run dev      # Chạy development server
npm run build    # Build production
npm run preview  # Preview production build
```

## URLs quan trọng

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api
- Backend Health: http://localhost:5000

## Tài liệu đầy đủ

- [VSCODE_SETUP.md](./VSCODE_SETUP.md) - Hướng dẫn chi tiết từng bước
- [README.md](./README.md) - Tài liệu đầy đủ về project
- [DEPLOYMENT.md](./DEPLOYMENT.md) - Hướng dẫn deploy production

## Database mặc định

Khi chạy lần đầu, MongoDB sẽ tự tạo database `nt-beauty-spa` với collections:
- customers
- services
- bookings
- staff
- inventory

## Demo Data (optional)

Nếu muốn có sẵn dữ liệu demo, xem file `DEMO_DATA.md` (coming soon)

---

**Bắt đầu ngay thôi!** 🚀
