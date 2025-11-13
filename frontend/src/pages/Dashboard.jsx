import { useState, useEffect } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import api from '../services/api';
import { toast } from 'react-toastify';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [chartData, setChartData] = useState([]);
  const [period, setPeriod] = useState('today');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, [period]);

  const fetchDashboardData = async () => {
    try {
      const [statsRes, chartRes] = await Promise.all([
        api.get(`/dashboard/stats?period=${period}`),
        api.get(`/dashboard/revenue-chart?period=week`)
      ]);

      setStats(statsRes.data.data);
      setChartData(chartRes.data.data);
    } catch (error) {
      toast.error('Không thể tải dữ liệu dashboard');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-lg">Đang tải...</div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
        <select
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
          className="input-field w-auto"
        >
          <option value="today">Hôm nay</option>
          <option value="week">Tuần này</option>
          <option value="month">Tháng này</option>
          <option value="year">Năm này</option>
        </select>
      </div>

      {/* Stats Cards */}
      <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        <div className="card bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90">Doanh thu</p>
              <p className="mt-2 text-3xl font-bold">
                {stats?.revenue?.toLocaleString('vi-VN')} ₫
              </p>
            </div>
            <div className="text-4xl">💰</div>
          </div>
        </div>

        <div className="card bg-gradient-to-br from-green-500 to-green-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90">Khách mới</p>
              <p className="mt-2 text-3xl font-bold">{stats?.newCustomers}</p>
            </div>
            <div className="text-4xl">👥</div>
          </div>
        </div>

        <div className="card bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90">Lịch hẹn</p>
              <p className="mt-2 text-3xl font-bold">{stats?.totalBookings}</p>
            </div>
            <div className="text-4xl">📅</div>
          </div>
        </div>

        <div className="card bg-gradient-to-br from-orange-500 to-orange-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90">Tỷ lệ hoàn thành</p>
              <p className="mt-2 text-3xl font-bold">{stats?.conversionRate}%</p>
            </div>
            <div className="text-4xl">📈</div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="card">
          <h2 className="mb-4 text-xl font-bold text-gray-800">Doanh thu 7 ngày qua</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="revenue" stroke="#8B5CF6" name="Doanh thu" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h2 className="mb-4 text-xl font-bold text-gray-800">Lịch hẹn 7 ngày qua</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="bookings" fill="#EC4899" name="Lịch hẹn" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Services & Booking Status */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="card">
          <h2 className="mb-4 text-xl font-bold text-gray-800">Dịch vụ phổ biến nhất</h2>
          <div className="space-y-3">
            {stats?.topServices?.length > 0 ? (
              stats.topServices.map((service, index) => (
                <div key={index} className="flex items-center justify-between rounded-lg bg-gray-50 p-3">
                  <div>
                    <p className="font-medium text-gray-800">{service.name}</p>
                    <p className="text-sm text-gray-600">{service.area}</p>
                  </div>
                  <span className="rounded-full bg-primary px-3 py-1 text-sm font-medium text-white">
                    {service.count} buổi
                  </span>
                </div>
              ))
            ) : (
              <p className="text-gray-500">Chưa có dữ liệu</p>
            )}
          </div>
        </div>

        <div className="card">
          <h2 className="mb-4 text-xl font-bold text-gray-800">Trạng thái lịch hẹn</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between rounded-lg bg-green-50 p-3">
              <span className="text-gray-700">Hoàn thành</span>
              <span className="font-bold text-green-600">{stats?.completedBookings}</span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-yellow-50 p-3">
              <span className="text-gray-700">Đang chờ</span>
              <span className="font-bold text-yellow-600">{stats?.pendingBookings}</span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-red-50 p-3">
              <span className="text-gray-700">Đã hủy</span>
              <span className="font-bold text-red-600">{stats?.cancelledBookings}</span>
            </div>
            {stats?.lowStockCount > 0 && (
              <div className="flex items-center justify-between rounded-lg bg-orange-50 p-3">
                <span className="text-gray-700">Cảnh báo tồn kho thấp</span>
                <span className="font-bold text-orange-600">{stats.lowStockCount} sản phẩm</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
