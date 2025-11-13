# Hướng dẫn Deploy NT Beauty Spa

Hướng dẫn chi tiết deploy ứng dụng lên môi trường production với:
- **Frontend**: Vercel
- **Backend**: Railway
- **Database**: MongoDB Atlas

## 1. Deploy Database - MongoDB Atlas

### Bước 1: Tạo tài khoản MongoDB Atlas
1. Truy cập [https://www.mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Đăng ký tài khoản miễn phí (Free Tier - 512MB)

### Bước 2: Tạo Cluster
1. Chọn "Build a Database"
2. Chọn FREE tier (M0 Sandbox)
3. Chọn Cloud Provider: AWS
4. Chọn Region gần Việt Nam nhất (Singapore hoặc Mumbai)
5. Đặt tên cluster: `nt-beauty-spa`
6. Click "Create"

### Bước 3: Tạo Database User
1. Vào tab "Database Access"
2. Click "Add New Database User"
3. Chọn "Password" authentication
4. Username: `ntbeautyspa`
5. Password: Tạo password mạnh (lưu lại)
6. Database User Privileges: "Read and write to any database"
7. Click "Add User"

### Bước 4: Whitelist IP Address
1. Vào tab "Network Access"
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (0.0.0.0/0)
4. Click "Confirm"

### Bước 5: Lấy Connection String
1. Vào tab "Database"
2. Click "Connect" trên cluster
3. Chọn "Connect your application"
4. Copy connection string:
```
mongodb+srv://ntbeautyspa:<password>@nt-beauty-spa.xxxxx.mongodb.net/?retryWrites=true&w=majority
```
5. Thay `<password>` bằng password thực

## 2. Deploy Backend - Railway

### Bước 1: Chuẩn bị code
1. Tạo file `.env` trong thư mục `backend/` (không commit):
```env
PORT=5000
MONGODB_URI=mongodb+srv://ntbeautyspa:YOUR_PASSWORD@nt-beauty-spa.xxxxx.mongodb.net/nt-beauty-spa?retryWrites=true&w=majority
JWT_SECRET=your-super-secret-production-key-change-this-123456
JWT_EXPIRE=7d
NODE_ENV=production
```

2. Thêm `.gitignore` trong thư mục `backend/`:
```
node_modules/
.env
```

3. Đảm bảo `package.json` có script `start`:
```json
{
  "scripts": {
    "start": "node src/server.js",
    "dev": "nodemon src/server.js"
  }
}
```

### Bước 2: Deploy lên Railway

1. Truy cập [https://railway.app](https://railway.app)
2. Đăng nhập bằng GitHub
3. Click "New Project"
4. Chọn "Deploy from GitHub repo"
5. Chọn repository của bạn
6. Railway sẽ tự động detect Node.js project

### Bước 3: Cấu hình Environment Variables

1. Vào project trên Railway
2. Click vào service backend
3. Vào tab "Variables"
4. Thêm các biến môi trường:
```
PORT=5000
MONGODB_URI=mongodb+srv://ntbeautyspa:YOUR_PASSWORD@nt-beauty-spa.xxxxx.mongodb.net/nt-beauty-spa?retryWrites=true&w=majority
JWT_SECRET=your-super-secret-production-key-change-this-123456
JWT_EXPIRE=7d
NODE_ENV=production
```

### Bước 4: Cấu hình Railway

1. Vào tab "Settings"
2. Root Directory: `backend`
3. Start Command: `npm start`
4. Click "Deploy"

### Bước 5: Lấy URL Backend

1. Vào tab "Settings"
2. Trong phần "Domains", click "Generate Domain"
3. Copy URL (ví dụ: `https://nt-beauty-spa-backend.up.railway.app`)

## 3. Deploy Frontend - Vercel

### Bước 1: Chuẩn bị code

1. Tạo file `.env` trong thư mục `frontend/` (không commit):
```env
VITE_API_URL=https://nt-beauty-spa-backend.up.railway.app/api
```

2. Thêm `.gitignore` trong thư mục `frontend/`:
```
node_modules/
dist/
.env
```

3. Đảm bảo `package.json` có đúng scripts:
```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  }
}
```

### Bước 2: Deploy lên Vercel

1. Truy cập [https://vercel.com](https://vercel.com)
2. Đăng nhập bằng GitHub
3. Click "Add New..." → "Project"
4. Import repository của bạn
5. Vercel sẽ tự động detect Vite project

### Bước 3: Cấu hình Project

1. Framework Preset: `Vite`
2. Root Directory: `frontend`
3. Build Command: `npm run build`
4. Output Directory: `dist`

### Bước 4: Environment Variables

Thêm biến môi trường:
```
VITE_API_URL=https://nt-beauty-spa-backend.up.railway.app/api
```

### Bước 5: Deploy

1. Click "Deploy"
2. Đợi Vercel build & deploy (khoảng 1-2 phút)
3. Lấy URL production (ví dụ: `https://nt-beauty-spa.vercel.app`)

## 4. Cấu hình CORS

Sau khi có URL frontend, cập nhật CORS trong backend:

1. Mở file `backend/src/server.js`
2. Cập nhật CORS configuration:
```javascript
const cors = require('cors');

app.use(cors({
  origin: [
    'http://localhost:3000',
    'https://nt-beauty-spa.vercel.app'  // Thêm URL Vercel
  ],
  credentials: true
}));
```

3. Commit và push code
4. Railway sẽ tự động redeploy

## 5. Tạo Admin Account

Sau khi deploy xong, tạo tài khoản admin đầu tiên:

### Cách 1: Sử dụng API

```bash
curl -X POST https://nt-beauty-spa-backend.up.railway.app/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Admin",
    "email": "admin@ntbeautyspa.com",
    "password": "admin123456",
    "phone": "0123456789",
    "role": "admin"
  }'
```

### Cách 2: Sử dụng MongoDB Atlas

1. Vào MongoDB Atlas
2. Click "Browse Collections"
3. Vào collection `staffs`
4. Click "Insert Document"
5. Thêm admin user (password cần hash bằng bcrypt trước)

## 6. Kiểm tra Deployment

### Test Backend
```bash
# Health check
curl https://nt-beauty-spa-backend.up.railway.app/

# Login test
curl -X POST https://nt-beauty-spa-backend.up.railway.app/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "admin@ntbeautyspa.com", "password": "admin123456"}'
```

### Test Frontend
1. Truy cập `https://nt-beauty-spa.vercel.app`
2. Đăng nhập với tài khoản admin
3. Kiểm tra các chức năng

## 7. Monitoring & Maintenance

### Railway
- Xem logs: Railway Dashboard → Deployments → Logs
- Xem metrics: CPU, Memory, Network usage
- Free tier: 500 hours/month

### Vercel
- Xem analytics: Vercel Dashboard → Analytics
- Xem deployment logs
- Free tier: Unlimited bandwidth cho hobby projects

### MongoDB Atlas
- Monitor database usage
- Free tier: 512MB storage
- Set up alerts cho storage usage

## 8. Custom Domain (Optional)

### Vercel (Frontend)
1. Vào Settings → Domains
2. Thêm domain của bạn (ví dụ: ntbeautyspa.com)
3. Cấu hình DNS theo hướng dẫn

### Railway (Backend)
1. Vào Settings → Domains
2. Thêm custom domain (ví dụ: api.ntbeautyspa.com)
3. Cấu hình DNS

## 9. Troubleshooting

### Backend không kết nối được database
- Kiểm tra MONGODB_URI
- Kiểm tra Network Access trên Atlas (cho phép 0.0.0.0/0)
- Kiểm tra database user credentials

### Frontend không gọi được API
- Kiểm tra VITE_API_URL
- Kiểm tra CORS configuration
- Kiểm tra backend logs trên Railway

### Build failed
- Kiểm tra Node.js version compatibility
- Kiểm tra dependencies trong package.json
- Kiểm tra build logs

## 10. Cập nhật sau khi Deploy

### Cập nhật Backend
1. Push code lên GitHub
2. Railway tự động rebuild & redeploy
3. Kiểm tra logs

### Cập nhật Frontend
1. Push code lên GitHub
2. Vercel tự động rebuild & redeploy
3. Clear cache nếu cần

## 11. Backup & Recovery

### Database Backup
1. MongoDB Atlas tự động backup (Point-in-Time Recovery)
2. Free tier: 2-day retention
3. Manual backup: Export collections

### Code Backup
- Sử dụng Git & GitHub
- Tag releases quan trọng
- Maintain changelog

## 12. Security Best Practices

- ✅ Sử dụng HTTPS (Vercel & Railway cung cấp SSL miễn phí)
- ✅ Không commit .env files
- ✅ Sử dụng strong JWT secret
- ✅ Rate limiting cho API
- ✅ Validate input data
- ✅ Regular dependency updates
- ✅ Monitor error logs

## Chi phí ước tính

### Free Tier (Đủ cho MVP/Testing)
- MongoDB Atlas: FREE (512MB)
- Railway: FREE (500 hours/month)
- Vercel: FREE (Unlimited)
- **Total: $0/month**

### Production Scale
- MongoDB Atlas: $9-57/month (depending on usage)
- Railway: $5-20/month (depending on usage)
- Vercel: $20/month (Pro tier for team)
- **Total: $34-97/month**

## Kết luận

Sau khi hoàn thành các bước trên, bạn sẽ có:
- ✅ Frontend chạy trên Vercel
- ✅ Backend chạy trên Railway
- ✅ Database trên MongoDB Atlas
- ✅ HTTPS/SSL tự động
- ✅ Auto-deploy khi push code

**URL Example:**
- Frontend: `https://nt-beauty-spa.vercel.app`
- Backend: `https://nt-beauty-spa-backend.up.railway.app`
