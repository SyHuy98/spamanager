import { useState, useEffect } from 'react';
import api from '../services/api';
import { toast } from 'react-toastify';
import { format } from 'date-fns';

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [services, setServices] = useState([]);
  const [staff, setStaff] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    customer: '',
    service: '',
    staff: '',
    date: '',
    time: '',
    packageType: '5session',
    notes: '',
  });

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800',
    confirmed: 'bg-blue-100 text-blue-800',
    completed: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800',
    'no-show': 'bg-gray-100 text-gray-800',
  };

  const statusLabels = {
    pending: 'Đang chờ',
    confirmed: 'Đã xác nhận',
    completed: 'Hoàn thành',
    cancelled: 'Đã hủy',
    'no-show': 'Không đến',
  };

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [bookingsRes, customersRes, servicesRes, staffRes] = await Promise.all([
        api.get('/bookings'),
        api.get('/customers'),
        api.get('/services'),
        api.get('/staff'),
      ]);

      setBookings(bookingsRes.data.data);
      setCustomers(customersRes.data.data);
      setServices(servicesRes.data.data);
      setStaff(staffRes.data.data);
    } catch (error) {
      toast.error('Không thể tải dữ liệu');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post('/bookings', formData);
      toast.success('Đặt lịch thành công');
      fetchData();
      handleCloseModal();
    } catch (error) {
      toast.error(error.response?.data?.error || 'Có lỗi xảy ra');
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      if (newStatus === 'completed') {
        await api.put(`/bookings/${id}/complete`);
      } else {
        await api.put(`/bookings/${id}`, { status: newStatus });
      }
      toast.success('Cập nhật trạng thái thành công');
      fetchData();
    } catch (error) {
      toast.error('Không thể cập nhật trạng thái');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Bạn có chắc muốn xóa lịch hẹn này?')) return;

    try {
      await api.delete(`/bookings/${id}`);
      toast.success('Xóa lịch hẹn thành công');
      fetchData();
    } catch (error) {
      toast.error('Không thể xóa lịch hẹn');
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setFormData({
      customer: '',
      service: '',
      staff: '',
      date: '',
      time: '',
      packageType: '5session',
      notes: '',
    });
  };

  if (loading) {
    return <div className="flex items-center justify-center h-screen">Đang tải...</div>;
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-800">Quản lý lịch hẹn</h1>
        <button onClick={() => setShowModal(true)} className="btn-primary">
          + Đặt lịch mới
        </button>
      </div>

      {/* Table */}
      <div className="card overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                Khách hàng
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                Dịch vụ
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                Nhân viên
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                Ngày giờ
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                Gói
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                Trạng thái
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                Hành động
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {bookings.map((booking) => (
              <tr key={booking._id}>
                <td className="whitespace-nowrap px-6 py-4">
                  <div className="font-medium text-gray-900">{booking.customer?.name}</div>
                  <div className="text-sm text-gray-500">{booking.customer?.phone}</div>
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-gray-500">
                  {booking.service?.name}
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-gray-500">
                  {booking.staff?.name || '-'}
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-gray-500">
                  {format(new Date(booking.date), 'dd/MM/yyyy')} {booking.time}
                </td>
                <td className="whitespace-nowrap px-6 py-4">
                  <span className="text-sm text-gray-600">
                    {booking.packageType === '5session' && '5 buổi'}
                    {booking.packageType === '2year' && '2 năm'}
                    {booking.packageType === 'lifetime' && 'Trọn đời'}
                  </span>
                </td>
                <td className="whitespace-nowrap px-6 py-4">
                  <select
                    value={booking.status}
                    onChange={(e) => handleStatusChange(booking._id, e.target.value)}
                    className={`rounded-full px-3 py-1 text-xs font-medium ${statusColors[booking.status]}`}
                  >
                    {Object.entries(statusLabels).map(([value, label]) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-sm font-medium">
                  <button
                    onClick={() => handleDelete(booking._id)}
                    className="text-red-600 hover:text-red-900"
                  >
                    Xóa
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {bookings.length === 0 && (
          <div className="py-12 text-center text-gray-500">
            Chưa có lịch hẹn nào
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="w-full max-w-md rounded-lg bg-white p-6">
            <h2 className="mb-4 text-xl font-bold">Đặt lịch mới</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="label">Khách hàng *</label>
                <select
                  value={formData.customer}
                  onChange={(e) => setFormData({ ...formData, customer: e.target.value })}
                  className="input-field"
                  required
                >
                  <option value="">Chọn khách hàng</option>
                  {customers.map((customer) => (
                    <option key={customer._id} value={customer._id}>
                      {customer.name} - {customer.phone}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="label">Dịch vụ *</label>
                <select
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  className="input-field"
                  required
                >
                  <option value="">Chọn dịch vụ</option>
                  {services.map((service) => (
                    <option key={service._id} value={service._id}>
                      {service.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="label">Nhân viên</label>
                <select
                  value={formData.staff}
                  onChange={(e) => setFormData({ ...formData, staff: e.target.value })}
                  className="input-field"
                >
                  <option value="">Chọn nhân viên</option>
                  {staff.map((s) => (
                    <option key={s._id} value={s._id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">Ngày *</label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="input-field"
                    required
                  />
                </div>

                <div>
                  <label className="label">Giờ *</label>
                  <input
                    type="time"
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="input-field"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="label">Gói dịch vụ *</label>
                <select
                  value={formData.packageType}
                  onChange={(e) => setFormData({ ...formData, packageType: e.target.value })}
                  className="input-field"
                  required
                >
                  <option value="5session">Gói 5 buổi</option>
                  <option value="2year">Gói 2 năm</option>
                  <option value="lifetime">Gói trọn đời</option>
                </select>
              </div>

              <div>
                <label className="label">Ghi chú</label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="input-field"
                  rows="3"
                />
              </div>

              <div className="flex justify-end space-x-3">
                <button type="button" onClick={handleCloseModal} className="btn-secondary">
                  Hủy
                </button>
                <button type="submit" className="btn-primary">
                  Đặt lịch
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Bookings;
