# NT Beauty Spa - Hệ thống quản lý Spa Laser Hair Removal

Hệ thống quản lý toàn diện cho Spa triệt lông laser NT Beauty Spa, bao gồm quản lý khách hàng, dịch vụ, đặt lịch, nhân viên và tồn kho.

## Tính năng chính

### 1. **Quản lý khách hàng**
- ✅ Thêm, sửa, xóa khách hàng
- ✅ Tìm kiếm theo tên, SĐT, email
- ✅ Lưu thông tin: tên, SĐT, email, địa chỉ, ghi chú, ngày tham gia
- ✅ Quản lý gói dịch vụ của khách hàng

### 2. **Quản lý gói dịch vụ**
- ✅ Gói 5 buổi (5-session package)
- ✅ Gói 2 năm (2-year package)
- ✅ Gói trọn đời (lifetime package)
- ✅ Giá khác nhau cho từng vùng: chân, nách, bikini, mặt, tay, lưng, ngực, toàn thân
- ✅ Quản lý thời gian và mô tả dịch vụ

### 3. **Đặt lịch khách hàng**
- ✅ Tạo lịch hẹn mới
- ✅ Chọn khách hàng, dịch vụ, gói, ngày/giờ
- ✅ Phân công nhân viên
- ✅ Quản lý trạng thái: đang chờ, đã xác nhận, hoàn thành, đã hủy, không đến
- ✅ Tự động cập nhật số buổi còn lại trong gói

### 4. **Quản lý nhân viên & lịch làm việc**
- ✅ Thêm, sửa, xóa nhân viên
- ✅ Phân quyền: Admin, Manager, Technician, Receptionist
- ✅ Quản lý lịch làm việc theo ngày trong tuần
- ✅ Ghi nhận vi phạm và phạt

### 5. **Dashboard thống kê**
- ✅ Doanh thu theo ngày/tuần/tháng/năm
- ✅ Số khách hàng mới
- ✅ Tổng số lịch hẹn
- ✅ Tỷ lệ chuyển đổi (hoàn thành/tổng số)
- ✅ Biểu đồ doanh thu 7 ngày
- ✅ Biểu đồ lịch hẹn 7 ngày
- ✅ Top 5 dịch vụ phổ biến
- ✅ Trạng thái lịch hẹn

### 6. **Quản lý tồn kho**
- ✅ Theo dõi bột, foam cạo râu, dung dịch khử trùng, giấy cuộn, thiết bị
- ✅ Cảnh báo khi số lượng thấp hơn mức đặt lại
- ✅ Nhập/xuất kho
- ✅ Lịch sử nhập hàng

## Công nghệ sử dụng

### Backend
- **Node.js** + **Express.js** - REST API server
- **MongoDB** + **Mongoose** - Database
- **JWT** + **bcryptjs** - Authentication & Security
- **express-validator** - Validation
- **CORS** - Cross-Origin Resource Sharing

### Frontend
- **React 18** - UI Library
- **React Router v6** - Routing
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Recharts** - Charts & Graphs
- **Axios** - HTTP Client
- **React Toastify** - Notifications
- **date-fns** - Date formatting

## Cài đặt và chạy dự án

### Yêu cầu
- Node.js >= 16.x
- MongoDB >= 5.x (hoặc MongoDB Atlas)
- npm hoặc yarn

### 1. Clone repository
```bash
git clone <repository-url>
cd spamanager
```

### 2. Cài đặt Backend

```bash
cd backend

# Cài đặt dependencies
npm install

# Tạo file .env từ .env.example
cp .env.example .env

# Chỉnh sửa file .env với thông tin của bạn
# PORT=5000
# MONGODB_URI=mongodb://localhost:27017/nt-beauty-spa
# JWT_SECRET=your-super-secret-jwt-key
# JWT_EXPIRE=7d
# NODE_ENV=development

# Chạy server
npm run dev
```

Backend sẽ chạy tại: `http://localhost:5000`

### 3. Cài đặt Frontend

```bash
cd frontend

# Cài đặt dependencies
npm install

# Tạo file .env từ .env.example
cp .env.example .env

# Chỉnh sửa file .env
# VITE_API_URL=http://localhost:5000/api

# Chạy development server
npm run dev
```

Frontend sẽ chạy tại: `http://localhost:3000`

## Tạo tài khoản Admin đầu tiên

Sử dụng API endpoint hoặc MongoDB:

### Cách 1: Sử dụng API (Postman/Insomnia)
```bash
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "Admin",
  "email": "admin@ntbeautyspa.com",
  "password": "admin123456",
  "phone": "0123456789",
  "role": "admin"
}
```

### Cách 2: Sử dụng MongoDB Compass
1. Kết nối tới database
2. Vào collection `staffs`
3. Thêm document mới với thông tin admin

## Cấu trúc thư mục

```
spamanager/
├── backend/
│   ├── src/
│   │   ├── config/          # Database config
│   │   ├── controllers/     # Business logic
│   │   ├── middleware/      # Auth & error handling
│   │   ├── models/          # MongoDB schemas
│   │   ├── routes/          # API routes
│   │   └── server.js        # Entry point
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── contexts/        # React contexts
│   │   ├── pages/           # Page components
│   │   ├── services/        # API services
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── .env.example
│
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Đăng ký tài khoản
- `POST /api/auth/login` - Đăng nhập
- `GET /api/auth/me` - Lấy thông tin user hiện tại

### Customers
- `GET /api/customers` - Lấy danh sách khách hàng
- `GET /api/customers/:id` - Lấy thông tin khách hàng
- `POST /api/customers` - Tạo khách hàng mới
- `PUT /api/customers/:id` - Cập nhật khách hàng
- `DELETE /api/customers/:id` - Xóa khách hàng
- `POST /api/customers/:id/packages` - Thêm gói cho khách hàng

### Services
- `GET /api/services` - Lấy danh sách dịch vụ
- `GET /api/services/:id` - Lấy thông tin dịch vụ
- `POST /api/services` - Tạo dịch vụ mới
- `PUT /api/services/:id` - Cập nhật dịch vụ
- `DELETE /api/services/:id` - Xóa dịch vụ

### Bookings
- `GET /api/bookings` - Lấy danh sách lịch hẹn
- `GET /api/bookings/:id` - Lấy thông tin lịch hẹn
- `POST /api/bookings` - Tạo lịch hẹn mới
- `PUT /api/bookings/:id` - Cập nhật lịch hẹn
- `DELETE /api/bookings/:id` - Xóa lịch hẹn
- `PUT /api/bookings/:id/complete` - Đánh dấu hoàn thành

### Staff
- `GET /api/staff` - Lấy danh sách nhân viên
- `GET /api/staff/:id` - Lấy thông tin nhân viên
- `POST /api/staff` - Tạo nhân viên mới
- `PUT /api/staff/:id` - Cập nhật nhân viên
- `DELETE /api/staff/:id` - Xóa nhân viên
- `PUT /api/staff/:id/schedule` - Cập nhật lịch làm việc
- `POST /api/staff/:id/violations` - Thêm vi phạm

### Inventory
- `GET /api/inventory` - Lấy danh sách tồn kho
- `GET /api/inventory/:id` - Lấy thông tin sản phẩm
- `POST /api/inventory` - Tạo sản phẩm mới
- `PUT /api/inventory/:id` - Cập nhật sản phẩm
- `DELETE /api/inventory/:id` - Xóa sản phẩm
- `PUT /api/inventory/:id/quantity` - Cập nhật số lượng
- `GET /api/inventory/alerts` - Lấy cảnh báo tồn kho thấp

### Dashboard
- `GET /api/dashboard/stats` - Lấy thống kê tổng quan
- `GET /api/dashboard/revenue-chart` - Lấy dữ liệu biểu đồ doanh thu

## Tính năng bảo mật

- ✅ JWT Authentication
- ✅ Password hashing với bcrypt
- ✅ Protected routes
- ✅ Role-based access control
- ✅ CORS configuration
- ✅ Input validation

## Responsive Design

- ✅ Mobile-first approach
- ✅ Tablet & Desktop optimized
- ✅ Tailwind CSS responsive utilities

## Deployment

Xem file [DEPLOYMENT.md](./DEPLOYMENT.md) để biết hướng dẫn chi tiết về deploy lên:
- Frontend: Vercel
- Backend: Railway
- Database: MongoDB Atlas

## Troubleshooting

### Backend không kết nối được database
- Kiểm tra MongoDB đã chạy chưa: `mongod` hoặc `brew services start mongodb-community`
- Kiểm tra MONGODB_URI trong file .env
- Kiểm tra firewall/network settings

### Frontend không gọi được API
- Kiểm tra backend đã chạy chưa
- Kiểm tra VITE_API_URL trong file .env
- Kiểm tra CORS settings trong backend

### Lỗi authentication
- Xóa localStorage và đăng nhập lại
- Kiểm tra JWT_SECRET trong .env
- Kiểm tra token expiry time

## Liên hệ & Hỗ trợ

Nếu có vấn đề hoặc câu hỏi, vui lòng tạo issue trên GitHub repository.

## License

MIT License - Copyright (c) 2024 NT Beauty Spa
