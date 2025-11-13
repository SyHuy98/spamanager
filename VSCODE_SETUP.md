# Hướng dẫn triển khai NT Beauty Spa trong VSCode

Hướng dẫn chi tiết từng bước để chạy dự án trên máy tính của bạn.

## Bước 1: Cài đặt các công cụ cần thiết

### 1.1. Cài đặt Node.js
1. Truy cập: https://nodejs.org/
2. Download phiên bản **LTS** (khuyên dùng)
3. Cài đặt (Next → Next → Finish)
4. Kiểm tra đã cài thành công:
```bash
node --version   # Phải hiển thị: v18.x.x hoặc cao hơn
npm --version    # Phải hiển thị: 9.x.x hoặc cao hơn
```

### 1.2. Cài đặt MongoDB

#### Windows:
1. Truy cập: https://www.mongodb.com/try/download/community
2. Chọn phiên bản Windows, download và cài đặt
3. Chọn "Complete" installation
4. Tick "Install MongoDB as a Service"
5. Tick "Install MongoDB Compass" (GUI tool)
6. Finish

Hoặc dùng Chocolatey (nếu đã cài):
```bash
choco install mongodb
```

#### macOS:
```bash
# Cài Homebrew (nếu chưa có)
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Cài MongoDB
brew tap mongodb/brew
brew install mongodb-community

# Khởi động MongoDB
brew services start mongodb-community
```

#### Linux (Ubuntu/Debian):
```bash
# Import public key
wget -qO - https://www.mongodb.org/static/pgp/server-7.0.asc | sudo apt-key add -

# Create list file
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/7.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list

# Update và install
sudo apt-get update
sudo apt-get install -y mongodb-org

# Start MongoDB
sudo systemctl start mongod
sudo systemctl enable mongod
```

#### Kiểm tra MongoDB đã chạy:
```bash
# Windows (PowerShell as Admin)
net start MongoDB

# macOS/Linux
sudo systemctl status mongod
# hoặc
brew services list | grep mongodb
```

### 1.3. Cài đặt Git
1. Truy cập: https://git-scm.com/downloads
2. Download và cài đặt
3. Kiểm tra:
```bash
git --version
```

### 1.4. Cài đặt VSCode
1. Truy cập: https://code.visualstudio.com/
2. Download và cài đặt
3. Cài các Extension hữu ích:
   - **ES7+ React/Redux/React-Native snippets** (dsznajder)
   - **Prettier - Code formatter** (esbenp)
   - **ESLint** (dbaeumer)
   - **MongoDB for VS Code** (mongodb)
   - **Thunder Client** (rangav) - Test API
   - **Auto Rename Tag** (formulahendry)

## Bước 2: Clone và mở project

### 2.1. Clone repository

```bash
# Tạo thư mục cho projects (tùy chọn)
mkdir ~/Projects
cd ~/Projects

# Clone repository
git clone https://github.com/SyHuy98/spamanager.git
# Hoặc nếu đã có local: git pull origin claude/nt-beauty-spa-system-011CV5potJedgjYc7X9oYNRz

# Di chuyển vào thư mục
cd spamanager
```

### 2.2. Mở trong VSCode

**Cách 1: Từ Terminal**
```bash
code .
```

**Cách 2: Từ VSCode**
- Mở VSCode
- File → Open Folder
- Chọn thư mục `spamanager`

## Bước 3: Setup Backend

### 3.1. Mở Terminal trong VSCode
- Nhấn **Ctrl + `** (backtick) hoặc
- Terminal → New Terminal

### 3.2. Di chuyển vào thư mục backend
```bash
cd backend
```

### 3.3. Cài đặt dependencies
```bash
npm install
```

**Chờ khoảng 1-2 phút.** Nếu thấy warning (màu vàng) thì không sao, chỉ cần không có error (màu đỏ).

### 3.4. Tạo file .env
```bash
# Windows (PowerShell)
Copy-Item .env.example .env

# macOS/Linux
cp .env.example .env
```

### 3.5. Chỉnh sửa file .env

Click vào file `backend/.env` trong VSCode và sửa nội dung:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/nt-beauty-spa
JWT_SECRET=nt-beauty-spa-super-secret-key-123456789
JWT_EXPIRE=7d
NODE_ENV=development
```

**Lưu file** (Ctrl + S)

### 3.6. Kiểm tra kết nối MongoDB

Mở MongoDB Compass (nếu đã cài):
- Connection String: `mongodb://localhost:27017`
- Click "Connect"
- Bạn sẽ thấy danh sách databases

## Bước 4: Setup Frontend

### 4.1. Mở Terminal mới
- Click vào dấu **+** bên cạnh terminal hiện tại
- Hoặc nhấn **Ctrl + Shift + `**

### 4.2. Di chuyển vào thư mục frontend
```bash
cd frontend
```

### 4.3. Cài đặt dependencies
```bash
npm install
```

**Chờ khoảng 2-3 phút.**

### 4.4. Tạo file .env
```bash
# Windows (PowerShell)
Copy-Item .env.example .env

# macOS/Linux
cp .env.example .env
```

### 4.5. Chỉnh sửa file .env

Click vào file `frontend/.env` và sửa:

```env
VITE_API_URL=http://localhost:5000/api
```

**Lưu file** (Ctrl + S)

## Bước 5: Chạy ứng dụng

### 5.1. Chạy Backend
Trong terminal backend (terminal đầu tiên):
```bash
cd backend
npm run dev
```

**Kết quả mong đợi:**
```
Server running in development mode on port 5000
MongoDB Connected: localhost
```

**Nếu có lỗi:** Xem phần [Xử lý lỗi](#bước-7-xử-lý-lỗi-thường-gặp) bên dưới

### 5.2. Chạy Frontend
Trong terminal frontend (terminal thứ hai):
```bash
cd frontend
npm run dev
```

**Kết quả mong đợi:**
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

### 5.3. Mở trình duyệt
- Tự động mở: http://localhost:3000
- Hoặc **Ctrl + Click** vào link trong terminal
- Hoặc mở trình duyệt và truy cập: **http://localhost:3000**

## Bước 6: Tạo tài khoản Admin và test

### 6.1. Tạo tài khoản Admin

**Cách 1: Dùng Thunder Client trong VSCode**

1. Cài extension **Thunder Client**
2. Click icon Thunder Client (thanh bên trái)
3. Click "New Request"
4. Cấu hình:
   - Method: **POST**
   - URL: `http://localhost:5000/api/auth/register`
   - Tab "Body" → chọn "JSON"
   - Nhập:
   ```json
   {
     "name": "Admin NT Spa",
     "email": "admin@ntbeautyspa.com",
     "password": "admin123456",
     "phone": "0901234567",
     "role": "admin"
   }
   ```
5. Click "Send"

**Kết quả mong đợi:**
```json
{
  "success": true,
  "token": "eyJhbGc...",
  "data": {
    "id": "...",
    "name": "Admin NT Spa",
    "email": "admin@ntbeautyspa.com",
    "role": "admin"
  }
}
```

**Cách 2: Dùng cURL (Terminal)**

Mở terminal mới:
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Admin NT Spa\",\"email\":\"admin@ntbeautyspa.com\",\"password\":\"admin123456\",\"phone\":\"0901234567\",\"role\":\"admin\"}"
```

**Cách 3: Dùng Postman**
1. Download Postman: https://www.postman.com/downloads/
2. Tạo request tương tự Thunder Client

### 6.2. Đăng nhập vào hệ thống

1. Mở trình duyệt: http://localhost:3000
2. Bạn sẽ thấy trang Login
3. Nhập:
   - **Email:** admin@ntbeautyspa.com
   - **Password:** admin123456
4. Click "Đăng nhập"

**Bạn sẽ được chuyển đến Dashboard!** 🎉

## Bước 7: Test các chức năng

### 7.1. Thêm dịch vụ
1. Click "Dịch vụ" trên sidebar
2. Click "+ Thêm dịch vụ"
3. Nhập thông tin:
   - Tên: Triệt lông chân
   - Vùng: Chân
   - Giá 5 buổi: 1500000
   - Giá 2 năm: 5000000
   - Giá trọn đời: 8000000
   - Thời gian: 60 phút
4. Click "Thêm"

### 7.2. Thêm khách hàng
1. Click "Khách hàng"
2. Click "+ Thêm khách hàng"
3. Nhập thông tin:
   - Tên: Nguyễn Văn A
   - SĐT: 0912345678
   - Email: nguyenvana@gmail.com
   - Địa chỉ: 123 Đường ABC, Q.1, TP.HCM
4. Click "Thêm"

### 7.3. Tạo lịch hẹn
1. Click "Đặt lịch"
2. Click "+ Đặt lịch mới"
3. Chọn:
   - Khách hàng: Nguyễn Văn A
   - Dịch vụ: Triệt lông chân
   - Gói: Gói 5 buổi
   - Ngày: Hôm nay
   - Giờ: 14:00
4. Click "Đặt lịch"

### 7.4. Thêm nhân viên
1. Click "Nhân viên"
2. Click "+ Thêm nhân viên"
3. Nhập thông tin:
   - Tên: Trần Thị B
   - Email: tranthib@ntbeautyspa.com
   - Password: staff123456
   - SĐT: 0923456789
   - Vai trò: Kỹ thuật viên
4. Click "Thêm"

### 7.5. Thêm sản phẩm tồn kho
1. Click "Tồn kho"
2. Click "+ Thêm sản phẩm"
3. Nhập:
   - Tên: Bột triệt lông premium
   - Danh mục: Bột
   - Số lượng: 50
   - Đơn vị: gói
   - Mức đặt lại: 10
   - Giá: 200000
4. Click "Thêm"

### 7.6. Kiểm tra Dashboard
1. Click "Dashboard"
2. Bạn sẽ thấy:
   - Thống kê doanh thu
   - Số khách hàng mới
   - Số lịch hẹn
   - Biểu đồ
   - Top dịch vụ

## Bước 8: Xử lý lỗi thường gặp

### Lỗi 1: Cannot find module

**Triệu chứng:**
```
Error: Cannot find module 'express'
```

**Giải pháp:**
```bash
# Xóa node_modules và cài lại
rm -rf node_modules package-lock.json
npm install
```

### Lỗi 2: MongoDB connection failed

**Triệu chứng:**
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```

**Giải pháp:**

**Windows:**
```bash
# Mở Services (Win + R, gõ services.msc)
# Tìm "MongoDB Server", click chuột phải → Start

# Hoặc dùng PowerShell (as Admin)
net start MongoDB
```

**macOS:**
```bash
brew services start mongodb-community

# Kiểm tra
brew services list
```

**Linux:**
```bash
sudo systemctl start mongod
sudo systemctl enable mongod
```

### Lỗi 3: Port already in use

**Triệu chứng:**
```
Error: listen EADDRINUSE: address already in use :::5000
```

**Giải pháp:**

**Windows:**
```bash
# Tìm process đang dùng port 5000
netstat -ano | findstr :5000

# Kill process (thay PID bằng số hiện ra)
taskkill /PID <PID> /F
```

**macOS/Linux:**
```bash
# Tìm và kill process
lsof -ti:5000 | xargs kill -9
```

**Hoặc đổi port:**
- Sửa file `backend/.env`: `PORT=5001`
- Sửa file `frontend/.env`: `VITE_API_URL=http://localhost:5001/api`

### Lỗi 4: CORS error

**Triệu chứng:**
```
Access to XMLHttpRequest has been blocked by CORS policy
```

**Giải pháp:**
- Kiểm tra backend đang chạy
- Kiểm tra `VITE_API_URL` trong `frontend/.env`
- Restart backend

### Lỗi 5: Tailwind CSS không hoạt động

**Triệu chứng:**
Giao diện không có màu sắc, không đẹp

**Giải pháp:**
```bash
cd frontend
npm install -D tailwindcss postcss autoprefixer
npm run dev
```

### Lỗi 6: Cannot read properties of undefined

**Triệu chứng:**
Frontend hiển thị lỗi JavaScript

**Giải pháp:**
- Kiểm tra backend đang chạy
- Kiểm tra đã tạo admin account chưa
- Clear browser cache (Ctrl + Shift + R)
- Check console log (F12 → Console)

## Bước 9: Tips hữu ích

### 9.1. VSCode Shortcuts
- **Ctrl + `**: Mở/đóng terminal
- **Ctrl + B**: Ẩn/hiện sidebar
- **Ctrl + P**: Tìm file nhanh
- **Ctrl + Shift + F**: Tìm trong toàn bộ project
- **F2**: Rename biến/function
- **Alt + ↑/↓**: Di chuyển dòng code
- **Ctrl + /**: Comment/uncomment

### 9.2. Xem MongoDB data
**MongoDB Compass:**
1. Mở MongoDB Compass
2. Connect: `mongodb://localhost:27017`
3. Vào database: `nt-beauty-spa`
4. Xem các collections: customers, services, bookings, etc.

**VSCode Extension:**
1. Cài extension "MongoDB for VS Code"
2. Click icon MongoDB bên trái
3. Add Connection: `mongodb://localhost:27017`
4. Browse collections

### 9.3. Format code tự động
1. Cài extension "Prettier"
2. File → Preferences → Settings
3. Tìm "Format On Save" → Tick vào
4. Mỗi khi Ctrl + S, code tự động format đẹp

### 9.4. Debug Backend
Thêm vào file `.vscode/launch.json`:
```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "node",
      "request": "launch",
      "name": "Debug Backend",
      "skipFiles": ["<node_internals>/**"],
      "program": "${workspaceFolder}/backend/src/server.js",
      "envFile": "${workspaceFolder}/backend/.env"
    }
  ]
}
```

Sau đó nhấn F5 để debug

### 9.5. Xem logs rõ ràng
Trong terminal, logs sẽ hiển thị:
- **Backend:** Màu xanh/trắng
- **Frontend:** Màu xanh lá
- **Error:** Màu đỏ

## Bước 10: Stop ứng dụng

Khi muốn tắt:
1. Vào mỗi terminal
2. Nhấn **Ctrl + C**
3. Confirm: Y (Yes)

Hoặc đóng VSCode luôn.

MongoDB vẫn chạy background, không cần tắt.

## Bước 11: Chạy lại sau này

Mỗi lần muốn chạy lại:

```bash
# Terminal 1: Backend
cd backend
npm run dev

# Terminal 2: Frontend
cd frontend
npm run dev
```

Mở trình duyệt: http://localhost:3000

## Tổng kết checklist

- [ ] Đã cài Node.js (v16+)
- [ ] Đã cài MongoDB
- [ ] Đã cài Git
- [ ] Đã cài VSCode + Extensions
- [ ] Đã clone project
- [ ] Đã `npm install` cho backend
- [ ] Đã `npm install` cho frontend
- [ ] Đã tạo file .env cho backend
- [ ] Đã tạo file .env cho frontend
- [ ] MongoDB đang chạy
- [ ] Backend chạy thành công (port 5000)
- [ ] Frontend chạy thành công (port 3000)
- [ ] Đã tạo tài khoản admin
- [ ] Đã đăng nhập thành công
- [ ] Đã test thêm dữ liệu

## Video hướng dẫn (nếu cần)

Nếu gặp khó khăn, có thể xem video hướng dẫn tương tự:
- YouTube: "How to run MERN stack project"
- YouTube: "Node.js MongoDB setup tutorial"

## Liên hệ hỗ trợ

Nếu vẫn gặp lỗi:
1. Chụp màn hình lỗi
2. Copy toàn bộ error log
3. Mở GitHub Issues
4. Mô tả chi tiết bước gây lỗi

---

**Chúc bạn thành công! 🎉**
