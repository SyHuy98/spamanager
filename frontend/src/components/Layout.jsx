import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Layout = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => {
    return location.pathname === path ? 'bg-primary text-white' : 'text-gray-700 hover:bg-gray-100';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 z-40 h-screen w-64 bg-white shadow-lg">
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex h-16 items-center justify-center border-b border-gray-200 bg-gradient-to-r from-primary to-secondary">
            <h1 className="text-xl font-bold text-white">NT Beauty Spa</h1>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto p-4">
            <ul className="space-y-2">
              <li>
                <Link
                  to="/"
                  className={`flex items-center rounded-lg px-4 py-3 font-medium transition-colors ${isActive('/')}`}
                >
                  <span className="mr-3">📊</span>
                  Dashboard
                </Link>
              </li>
              <li>
                <Link
                  to="/customers"
                  className={`flex items-center rounded-lg px-4 py-3 font-medium transition-colors ${isActive('/customers')}`}
                >
                  <span className="mr-3">👥</span>
                  Khách hàng
                </Link>
              </li>
              <li>
                <Link
                  to="/bookings"
                  className={`flex items-center rounded-lg px-4 py-3 font-medium transition-colors ${isActive('/bookings')}`}
                >
                  <span className="mr-3">📅</span>
                  Đặt lịch
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className={`flex items-center rounded-lg px-4 py-3 font-medium transition-colors ${isActive('/services')}`}
                >
                  <span className="mr-3">✨</span>
                  Dịch vụ
                </Link>
              </li>
              <li>
                <Link
                  to="/staff"
                  className={`flex items-center rounded-lg px-4 py-3 font-medium transition-colors ${isActive('/staff')}`}
                >
                  <span className="mr-3">👨‍💼</span>
                  Nhân viên
                </Link>
              </li>
              <li>
                <Link
                  to="/inventory"
                  className={`flex items-center rounded-lg px-4 py-3 font-medium transition-colors ${isActive('/inventory')}`}
                >
                  <span className="mr-3">📦</span>
                  Tồn kho
                </Link>
              </li>
            </ul>
          </nav>

          {/* User Info */}
          <div className="border-t border-gray-200 p-4">
            <div className="mb-2 flex items-center">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white">
                {user?.name?.charAt(0).toUpperCase()}
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-700">{user?.name}</p>
                <p className="text-xs text-gray-500">{user?.role}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="w-full rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-600"
            >
              Đăng xuất
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-64 min-h-screen p-8">
        {children}
      </main>
    </div>
  );
};

export default Layout;
