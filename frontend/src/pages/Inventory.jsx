import { useState, useEffect } from 'react';
import api from '../services/api';
import { toast } from 'react-toastify';

const Inventory = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [showQuantityModal, setShowQuantityModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);
  const [formData, setFormData] = useState({
    itemName: '',
    category: 'powder',
    quantity: 0,
    unit: 'pcs',
    reorderLevel: 10,
    pricePerUnit: 0,
  });
  const [quantityData, setQuantityData] = useState({
    quantity: 0,
    operation: 'add',
  });

  const categories = {
    powder: 'Bột',
    'shaving-foam': 'Foam cạo râu',
    disinfectant: 'Dung dịch khử trùng',
    'paper-rolls': 'Giấy cuộn',
    equipment: 'Thiết bị',
    other: 'Khác',
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const response = await api.get('/inventory');
      setItems(response.data.data);
    } catch (error) {
      toast.error('Không thể tải danh sách tồn kho');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingItem) {
        await api.put(`/inventory/${editingItem._id}`, formData);
        toast.success('Cập nhật sản phẩm thành công');
      } else {
        await api.post('/inventory', formData);
        toast.success('Thêm sản phẩm thành công');
      }

      fetchItems();
      handleCloseModal();
    } catch (error) {
      toast.error(error.response?.data?.error || 'Có lỗi xảy ra');
    }
  };

  const handleQuantitySubmit = async (e) => {
    e.preventDefault();

    try {
      await api.put(`/inventory/${selectedItem._id}/quantity`, quantityData);
      toast.success('Cập nhật số lượng thành công');
      fetchItems();
      setShowQuantityModal(false);
      setSelectedItem(null);
      setQuantityData({ quantity: 0, operation: 'add' });
    } catch (error) {
      toast.error(error.response?.data?.error || 'Có lỗi xảy ra');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Bạn có chắc muốn xóa sản phẩm này?')) return;

    try {
      await api.delete(`/inventory/${id}`);
      toast.success('Xóa sản phẩm thành công');
      fetchItems();
    } catch (error) {
      toast.error('Không thể xóa sản phẩm');
    }
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData({
      itemName: item.itemName,
      category: item.category,
      quantity: item.quantity,
      unit: item.unit,
      reorderLevel: item.reorderLevel,
      pricePerUnit: item.pricePerUnit,
    });
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingItem(null);
    setFormData({
      itemName: '',
      category: 'powder',
      quantity: 0,
      unit: 'pcs',
      reorderLevel: 10,
      pricePerUnit: 0,
    });
  };

  const openQuantityModal = (item) => {
    setSelectedItem(item);
    setShowQuantityModal(true);
  };

  if (loading) {
    return <div className="flex items-center justify-center h-screen">Đang tải...</div>;
  }

  const lowStockItems = items.filter((item) => item.needsReorder);

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-800">Quản lý tồn kho</h1>
        <button onClick={() => setShowModal(true)} className="btn-primary">
          + Thêm sản phẩm
        </button>
      </div>

      {/* Low Stock Alert */}
      {lowStockItems.length > 0 && (
        <div className="mb-6 rounded-lg bg-orange-50 p-4 border border-orange-200">
          <div className="flex items-center">
            <span className="mr-2 text-2xl">⚠️</span>
            <div>
              <h3 className="font-bold text-orange-800">Cảnh báo tồn kho thấp</h3>
              <p className="text-sm text-orange-700">
                Có {lowStockItems.length} sản phẩm cần đặt hàng lại
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div
            key={item._id}
            className={`card ${item.needsReorder ? 'border-2 border-orange-400' : ''}`}
          >
            <div className="mb-4 flex items-start justify-between">
              <div>
                <h3 className="font-bold text-gray-800">{item.itemName}</h3>
                <p className="text-sm text-gray-500">{categories[item.category]}</p>
              </div>
              {item.needsReorder && (
                <span className="rounded-full bg-orange-100 px-2 py-1 text-xs font-medium text-orange-800">
                  Cần đặt hàng
                </span>
              )}
            </div>

            <div className="mb-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Số lượng:</span>
                <span className="font-semibold">
                  {item.quantity} {item.unit}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Mức đặt lại:</span>
                <span className="font-semibold">
                  {item.reorderLevel} {item.unit}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Giá đơn vị:</span>
                <span className="font-semibold">
                  {item.pricePerUnit.toLocaleString()} ₫
                </span>
              </div>
              {item.lastRestocked && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Nhập gần nhất:</span>
                  <span className="text-xs text-gray-500">
                    {new Date(item.lastRestocked).toLocaleDateString('vi-VN')}
                  </span>
                </div>
              )}
            </div>

            <div className="flex justify-between">
              <button
                onClick={() => openQuantityModal(item)}
                className="text-blue-600 hover:text-blue-900"
              >
                Cập nhật SL
              </button>
              <div className="space-x-3">
                <button
                  onClick={() => handleEdit(item)}
                  className="text-primary hover:text-primary/80"
                >
                  Sửa
                </button>
                <button
                  onClick={() => handleDelete(item._id)}
                  className="text-red-600 hover:text-red-900"
                >
                  Xóa
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {items.length === 0 && (
        <div className="card text-center text-gray-500">
          Chưa có sản phẩm nào trong kho
        </div>
      )}

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="w-full max-w-md rounded-lg bg-white p-6">
            <h2 className="mb-4 text-xl font-bold">
              {editingItem ? 'Sửa sản phẩm' : 'Thêm sản phẩm'}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="label">Tên sản phẩm *</label>
                <input
                  type="text"
                  value={formData.itemName}
                  onChange={(e) => setFormData({ ...formData, itemName: e.target.value })}
                  className="input-field"
                  required
                />
              </div>

              <div>
                <label className="label">Danh mục *</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="input-field"
                  required
                >
                  {Object.entries(categories).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">Số lượng *</label>
                  <input
                    type="number"
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                    className="input-field"
                    required
                    min="0"
                  />
                </div>

                <div>
                  <label className="label">Đơn vị *</label>
                  <input
                    type="text"
                    value={formData.unit}
                    onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                    className="input-field"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">Mức đặt lại *</label>
                  <input
                    type="number"
                    value={formData.reorderLevel}
                    onChange={(e) => setFormData({ ...formData, reorderLevel: e.target.value })}
                    className="input-field"
                    required
                    min="0"
                  />
                </div>

                <div>
                  <label className="label">Giá đơn vị *</label>
                  <input
                    type="number"
                    value={formData.pricePerUnit}
                    onChange={(e) => setFormData({ ...formData, pricePerUnit: e.target.value })}
                    className="input-field"
                    required
                    min="0"
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-3">
                <button type="button" onClick={handleCloseModal} className="btn-secondary">
                  Hủy
                </button>
                <button type="submit" className="btn-primary">
                  {editingItem ? 'Cập nhật' : 'Thêm'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Quantity Modal */}
      {showQuantityModal && selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="w-full max-w-md rounded-lg bg-white p-6">
            <h2 className="mb-4 text-xl font-bold">Cập nhật số lượng</h2>
            <p className="mb-4 text-gray-600">
              Sản phẩm: <strong>{selectedItem.itemName}</strong>
            </p>
            <p className="mb-4 text-gray-600">
              Số lượng hiện tại: <strong>{selectedItem.quantity} {selectedItem.unit}</strong>
            </p>

            <form onSubmit={handleQuantitySubmit} className="space-y-4">
              <div>
                <label className="label">Thao tác *</label>
                <select
                  value={quantityData.operation}
                  onChange={(e) => setQuantityData({ ...quantityData, operation: e.target.value })}
                  className="input-field"
                  required
                >
                  <option value="add">Nhập thêm</option>
                  <option value="subtract">Xuất kho</option>
                </select>
              </div>

              <div>
                <label className="label">Số lượng *</label>
                <input
                  type="number"
                  value={quantityData.quantity}
                  onChange={(e) => setQuantityData({ ...quantityData, quantity: parseInt(e.target.value) })}
                  className="input-field"
                  required
                  min="1"
                />
              </div>

              <div className="flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowQuantityModal(false);
                    setSelectedItem(null);
                    setQuantityData({ quantity: 0, operation: 'add' });
                  }}
                  className="btn-secondary"
                >
                  Hủy
                </button>
                <button type="submit" className="btn-primary">
                  Cập nhật
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Inventory;
