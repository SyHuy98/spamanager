import { useState, useEffect } from 'react';
import api from '../services/api';
import { toast } from 'react-toastify';

const Staff = () => {
  const [staffList, setStaffList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    role: 'technician',
  });

  const roles = {
    admin: 'Quản trị viên',
    manager: 'Quản lý',
    technician: 'Kỹ thuật viên',
    receptionist: 'Lễ tân',
  };

  useEffect(() => {
    fetchStaff();
  }, []);

  const fetchStaff = async () => {
    try {
      const response = await api.get('/staff');
      setStaffList(response.data.data);
    } catch (error) {
      toast.error('Không thể tải danh sách nhân viên');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post('/staff', formData);
      toast.success('Thêm nhân viên thành công');
      fetchStaff();
      handleCloseModal();
    } catch (error) {
      toast.error(error.response?.data?.error || 'Có lỗi xảy ra');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Bạn có chắc muốn xóa nhân viên này?')) return;

    try {
      await api.delete(`/staff/${id}`);
      toast.success('Xóa nhân viên thành công');
      fetchStaff();
    } catch (error) {
      toast.error('Không thể xóa nhân viên');
    }
  };

  const handleToggleActive = async (id, isActive) => {
    try {
      await api.put(`/staff/${id}`, { isActive: !isActive });
      toast.success('Cập nhật trạng thái thành công');
      fetchStaff();
    } catch (error) {
      toast.error('Không thể cập nhật trạng thái');
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setFormData({
      name: '',
      email: '',
      password: '',
      phone: '',
      role: 'technician',
    });
  };

  if (loading) {
    return <div className="flex items-center justify-center h-screen">Đang tải...</div>;
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-800">Quản lý nhân viên</h1>
        <button onClick={() => setShowModal(true)} className="btn-primary">
          + Thêm nhân viên
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {staffList.map((staff) => (
          <div key={staff._id} className="card">
            <div className="mb-4 flex items-start justify-between">
              <div className="flex items-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-xl text-white">
                  {staff.name?.charAt(0).toUpperCase()}
                </div>
                <div className="ml-3">
                  <h3 className="font-bold text-gray-800">{staff.name}</h3>
                  <p className="text-sm text-gray-500">{roles[staff.role]}</p>
                </div>
              </div>
              <span
                className={`rounded-full px-2 py-1 text-xs font-medium ${
                  staff.isActive
                    ? 'bg-green-100 text-green-800'
                    : 'bg-red-100 text-red-800'
                }`}
              >
                {staff.isActive ? 'Hoạt động' : 'Vô hiệu'}
              </span>
            </div>

            <div className="mb-4 space-y-2 text-sm">
              <div className="flex items-center text-gray-600">
                <span className="mr-2">📧</span>
                {staff.email}
              </div>
              <div className="flex items-center text-gray-600">
                <span className="mr-2">📱</span>
                {staff.phone}
              </div>
              <div className="flex items-center text-gray-600">
                <span className="mr-2">📅</span>
                Tham gia: {new Date(staff.hireDate).toLocaleDateString('vi-VN')}
              </div>
              {staff.violations?.length > 0 && (
                <div className="flex items-center text-red-600">
                  <span className="mr-2">⚠️</span>
                  {staff.violations.length} vi phạm
                </div>
              )}
            </div>

            <div className="flex justify-end space-x-3">
              <button
                onClick={() => handleToggleActive(staff._id, staff.isActive)}
                className="text-blue-600 hover:text-blue-900"
              >
                {staff.isActive ? 'Vô hiệu' : 'Kích hoạt'}
              </button>
              <button
                onClick={() => handleDelete(staff._id)}
                className="text-red-600 hover:text-red-900"
              >
                Xóa
              </button>
            </div>
          </div>
        ))}
      </div>

      {staffList.length === 0 && (
        <div className="card text-center text-gray-500">
          Chưa có nhân viên nào
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="w-full max-w-md rounded-lg bg-white p-6">
            <h2 className="mb-4 text-xl font-bold">Thêm nhân viên</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="label">Tên nhân viên *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="input-field"
                  required
                />
              </div>

              <div>
                <label className="label">Email *</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="input-field"
                  required
                />
              </div>

              <div>
                <label className="label">Mật khẩu *</label>
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="input-field"
                  required
                  minLength="6"
                />
              </div>

              <div>
                <label className="label">Số điện thoại *</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="input-field"
                  required
                />
              </div>

              <div>
                <label className="label">Vai trò *</label>
                <select
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  className="input-field"
                  required
                >
                  {Object.entries(roles).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex justify-end space-x-3">
                <button type="button" onClick={handleCloseModal} className="btn-secondary">
                  Hủy
                </button>
                <button type="submit" className="btn-primary">
                  Thêm
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Staff;
