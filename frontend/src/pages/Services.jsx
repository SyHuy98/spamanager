import { useState, useEffect } from 'react';
import api from '../services/api';
import { toast } from 'react-toastify';

const Services = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    area: 'leg',
    price5Session: '',
    price2Year: '',
    priceLifetime: '',
    duration: 60,
    description: '',
  });

  const areas = [
    { value: 'leg', label: 'Chân' },
    { value: 'underarm', label: 'Nách' },
    { value: 'bikini', label: 'Bikini' },
    { value: 'face', label: 'Mặt' },
    { value: 'arm', label: 'Tay' },
    { value: 'back', label: 'Lưng' },
    { value: 'chest', label: 'Ngực' },
    { value: 'full-body', label: 'Toàn thân' },
  ];

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const response = await api.get('/services');
      setServices(response.data.data);
    } catch (error) {
      toast.error('Không thể tải danh sách dịch vụ');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingService) {
        await api.put(`/services/${editingService._id}`, formData);
        toast.success('Cập nhật dịch vụ thành công');
      } else {
        await api.post('/services', formData);
        toast.success('Thêm dịch vụ thành công');
      }

      fetchServices();
      handleCloseModal();
    } catch (error) {
      toast.error(error.response?.data?.error || 'Có lỗi xảy ra');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Bạn có chắc muốn xóa dịch vụ này?')) return;

    try {
      await api.delete(`/services/${id}`);
      toast.success('Xóa dịch vụ thành công');
      fetchServices();
    } catch (error) {
      toast.error('Không thể xóa dịch vụ');
    }
  };

  const handleEdit = (service) => {
    setEditingService(service);
    setFormData({
      name: service.name,
      area: service.area,
      price5Session: service.price5Session,
      price2Year: service.price2Year,
      priceLifetime: service.priceLifetime,
      duration: service.duration,
      description: service.description || '',
    });
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingService(null);
    setFormData({
      name: '',
      area: 'leg',
      price5Session: '',
      price2Year: '',
      priceLifetime: '',
      duration: 60,
      description: '',
    });
  };

  if (loading) {
    return <div className="flex items-center justify-center h-screen">Đang tải...</div>;
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-800">Quản lý dịch vụ</h1>
        <button onClick={() => setShowModal(true)} className="btn-primary">
          + Thêm dịch vụ
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <div key={service._id} className="card">
            <div className="mb-4">
              <h3 className="text-xl font-bold text-gray-800">{service.name}</h3>
              <p className="text-sm text-gray-500">Vùng: {areas.find(a => a.value === service.area)?.label}</p>
            </div>

            <div className="mb-4 space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Gói 5 buổi:</span>
                <span className="font-semibold">{service.price5Session.toLocaleString()} ₫</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Gói 2 năm:</span>
                <span className="font-semibold">{service.price2Year.toLocaleString()} ₫</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Gói trọn đời:</span>
                <span className="font-semibold">{service.priceLifetime.toLocaleString()} ₫</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Thời gian:</span>
                <span className="font-semibold">{service.duration} phút</span>
              </div>
            </div>

            <div className="flex justify-end space-x-3">
              <button onClick={() => handleEdit(service)} className="text-primary hover:text-primary/80">
                Sửa
              </button>
              <button onClick={() => handleDelete(service._id)} className="text-red-600 hover:text-red-900">
                Xóa
              </button>
            </div>
          </div>
        ))}
      </div>

      {services.length === 0 && (
        <div className="card text-center text-gray-500">
          Chưa có dịch vụ nào
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 overflow-y-auto">
          <div className="w-full max-w-md rounded-lg bg-white p-6 my-8">
            <h2 className="mb-4 text-xl font-bold">
              {editingService ? 'Sửa dịch vụ' : 'Thêm dịch vụ'}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="label">Tên dịch vụ *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="input-field"
                  required
                />
              </div>

              <div>
                <label className="label">Vùng điều trị *</label>
                <select
                  value={formData.area}
                  onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                  className="input-field"
                  required
                >
                  {areas.map((area) => (
                    <option key={area.value} value={area.value}>
                      {area.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">Giá 5 buổi *</label>
                  <input
                    type="number"
                    value={formData.price5Session}
                    onChange={(e) => setFormData({ ...formData, price5Session: e.target.value })}
                    className="input-field"
                    required
                  />
                </div>

                <div>
                  <label className="label">Giá 2 năm *</label>
                  <input
                    type="number"
                    value={formData.price2Year}
                    onChange={(e) => setFormData({ ...formData, price2Year: e.target.value })}
                    className="input-field"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">Giá trọn đời *</label>
                  <input
                    type="number"
                    value={formData.priceLifetime}
                    onChange={(e) => setFormData({ ...formData, priceLifetime: e.target.value })}
                    className="input-field"
                    required
                  />
                </div>

                <div>
                  <label className="label">Thời gian (phút) *</label>
                  <input
                    type="number"
                    value={formData.duration}
                    onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                    className="input-field"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="label">Mô tả</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="input-field"
                  rows="3"
                />
              </div>

              <div className="flex justify-end space-x-3">
                <button type="button" onClick={handleCloseModal} className="btn-secondary">
                  Hủy
                </button>
                <button type="submit" className="btn-primary">
                  {editingService ? 'Cập nhật' : 'Thêm'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Services;
