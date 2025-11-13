# Commands Reference - NT Beauty Spa

Danh sách các lệnh thường dùng khi làm việc với project.

## Setup một lần (First Time)

### Tự động (Khuyên dùng)
```bash
# macOS/Linux
chmod +x setup.sh
./setup.sh

# Windows PowerShell
.\setup.ps1
```

### Thủ công
```bash
# Cài backend
cd backend
npm install
cp .env.example .env

# Cài frontend
cd ../frontend
npm install
cp .env.example .env
```

## Chạy development

### Cách 1: Chạy từng terminal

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

### Cách 2: Từ root folder (VSCode)

**Terminal 1:**
```bash
npm run dev:backend
```

**Terminal 2:**
```bash
npm run dev:frontend
```

## MongoDB Commands

### Start MongoDB

**Windows:**
```bash
# PowerShell as Admin
net start MongoDB

# Hoặc từ Services.msc
# Tìm "MongoDB Server" → Start
```

**macOS:**
```bash
brew services start mongodb-community
```

**Linux:**
```bash
sudo systemctl start mongod
sudo systemctl enable mongod  # Auto-start on boot
```

### Stop MongoDB

**Windows:**
```bash
net stop MongoDB
```

**macOS:**
```bash
brew services stop mongodb-community
```

**Linux:**
```bash
sudo systemctl stop mongod
```

### Check MongoDB Status

**Windows:**
```bash
# PowerShell
Get-Service MongoDB

# Hoặc
sc query MongoDB
```

**macOS:**
```bash
brew services list | grep mongodb
```

**Linux:**
```bash
sudo systemctl status mongod
```

### MongoDB Shell

```bash
# Kết nối MongoDB shell
mongosh

# Hoặc (phiên bản cũ)
mongo

# Trong shell:
show dbs                      # Xem databases
use nt-beauty-spa             # Chọn database
show collections              # Xem collections
db.customers.find()           # Xem customers
db.customers.countDocuments() # Đếm customers
db.dropDatabase()             # XÓA database (cẩn thận!)
```

## API Testing Commands (cURL)

### Authentication

**Register Admin:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Admin","email":"admin@ntbeautyspa.com","password":"admin123456","phone":"0901234567","role":"admin"}'
```

**Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@ntbeautyspa.com","password":"admin123456"}'
```

**Get Current User:**
```bash
curl http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Customers

**Get All Customers:**
```bash
curl http://localhost:5000/api/customers \
  -H "Authorization: Bearer YOUR_TOKEN"
```

**Create Customer:**
```bash
curl -X POST http://localhost:5000/api/customers \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"name":"Nguyen Van A","phone":"0912345678","email":"nguyenvana@gmail.com"}'
```

### Services

**Get All Services:**
```bash
curl http://localhost:5000/api/services \
  -H "Authorization: Bearer YOUR_TOKEN"
```

**Create Service:**
```bash
curl -X POST http://localhost:5000/api/services \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"name":"Triệt lông chân","area":"leg","price5Session":1500000,"price2Year":5000000,"priceLifetime":8000000,"duration":60}'
```

### Dashboard Stats

**Get Stats:**
```bash
curl http://localhost:5000/api/dashboard/stats?period=today \
  -H "Authorization: Bearer YOUR_TOKEN"
```

**Get Revenue Chart:**
```bash
curl http://localhost:5000/api/dashboard/revenue-chart?period=week \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## Database Management

### Backup Database

**Windows:**
```bash
mongodump --db nt-beauty-spa --out C:\backup\
```

**macOS/Linux:**
```bash
mongodump --db nt-beauty-spa --out ~/backup/
```

### Restore Database

**Windows:**
```bash
mongorestore --db nt-beauty-spa C:\backup\nt-beauty-spa\
```

**macOS/Linux:**
```bash
mongorestore --db nt-beauty-spa ~/backup/nt-beauty-spa/
```

### Export Collection to JSON

```bash
mongoexport --db nt-beauty-spa --collection customers --out customers.json --pretty
```

### Import Collection from JSON

```bash
mongoimport --db nt-beauty-spa --collection customers --file customers.json
```

### Clear Database (Development only!)

```bash
# Kết nối mongosh
mongosh

# Chọn database
use nt-beauty-spa

# XÓA TẤT CẢ DATA
db.dropDatabase()

# Hoặc xóa từng collection
db.customers.deleteMany({})
db.services.deleteMany({})
db.bookings.deleteMany({})
db.staff.deleteMany({})
db.inventory.deleteMany({})
```

## Git Commands

### Xem changes
```bash
git status
git diff
```

### Commit changes
```bash
git add .
git commit -m "Your message"
```

### Push to remote
```bash
git push origin your-branch-name
```

### Pull latest changes
```bash
git pull origin your-branch-name
```

### Create new branch
```bash
git checkout -b feature/new-feature
```

### Switch branch
```bash
git checkout branch-name
```

## NPM Commands

### Cài đặt dependencies
```bash
npm install
```

### Cài package mới
```bash
npm install package-name

# Cài như dev dependency
npm install -D package-name
```

### Xóa và cài lại
```bash
rm -rf node_modules package-lock.json
npm install
```

### Update dependencies
```bash
npm update

# Kiểm tra outdated packages
npm outdated
```

### Audit security
```bash
npm audit
npm audit fix
```

## Build & Deploy

### Build Frontend
```bash
cd frontend
npm run build
```

Kết quả trong folder `frontend/dist/`

### Preview Production Build
```bash
cd frontend
npm run preview
```

### Run Backend Production
```bash
cd backend
NODE_ENV=production npm start
```

## Port Management

### Check port usage

**Windows:**
```bash
netstat -ano | findstr :5000
netstat -ano | findstr :3000
```

**macOS/Linux:**
```bash
lsof -ti:5000
lsof -ti:3000
```

### Kill process on port

**Windows:**
```bash
# Lấy PID từ lệnh trên, sau đó:
taskkill /PID <PID> /F
```

**macOS/Linux:**
```bash
kill -9 $(lsof -ti:5000)
kill -9 $(lsof -ti:3000)
```

## Logs & Debugging

### View real-time logs

Backend logs hiển thị trực tiếp trong terminal khi chạy `npm run dev`

### Clear npm cache
```bash
npm cache clean --force
```

### Node debugging
```bash
# Backend
node --inspect src/server.js

# Hoặc với nodemon
nodemon --inspect src/server.js
```

### VSCode debugging
Nhấn F5 sau khi config `.vscode/launch.json` (xem VSCODE_SETUP.md)

## Environment Variables

### Xem environment variables

**Windows:**
```bash
echo %NODE_ENV%
```

**macOS/Linux:**
```bash
echo $NODE_ENV
```

### Set environment variables

**Windows (PowerShell):**
```bash
$env:NODE_ENV="production"
```

**macOS/Linux:**
```bash
export NODE_ENV=production
```

## Useful Shortcuts

### VSCode
- `Ctrl + `` - Open terminal
- `Ctrl + Shift + `` - New terminal
- `Ctrl + C` - Stop process
- `Ctrl + D` - Duplicate line
- `Ctrl + /` - Comment line

### Terminal
- `Ctrl + C` - Stop running process
- `Ctrl + L` - Clear terminal (hoặc `clear`)
- `Tab` - Autocomplete
- `↑` - Previous command
- `Ctrl + R` - Search command history

## Health Checks

### Check Backend
```bash
curl http://localhost:5000
```

Expected: `{"success":true,"message":"NT Beauty Spa API is running"}`

### Check Frontend
Mở: http://localhost:3000

### Check MongoDB
```bash
mongosh --eval "db.runCommand({ping: 1})"
```

Expected: `{ ok: 1 }`

## Quick Reset Everything

Nếu gặp lỗi lạ, reset toàn bộ:

```bash
# Stop all processes (Ctrl+C in terminals)

# Xóa node_modules
rm -rf backend/node_modules backend/package-lock.json
rm -rf frontend/node_modules frontend/package-lock.json

# Xóa database (optional)
mongosh --eval "use nt-beauty-spa; db.dropDatabase()"

# Cài lại
cd backend && npm install && cd ..
cd frontend && npm install && cd ..

# Chạy lại
# Terminal 1: cd backend && npm run dev
# Terminal 2: cd frontend && npm run dev
```

---

**Lưu file này để tham khảo!** 📝
