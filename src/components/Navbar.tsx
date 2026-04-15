import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';

export default function Navbar() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="border-b border-gray-200 bg-white px-6 py-3 flex items-center justify-between">
      <Link to="/" className="text-lg font-semibold text-purple-600">
        TukuCak
      </Link>

      <div className="flex items-center gap-4 text-sm">
        <Link to="/products" className="text-gray-600 hover:text-gray-900">
          Products
        </Link>

        {user ? (
          <>
            <Link to="/cart" className="text-gray-600 hover:text-gray-900">
              Cart
            </Link>
            {user.role === 'ADMIN' && (
              <Link to="/admin" className="text-gray-600 hover:text-gray-900">
                Admin
              </Link>
            )}
            <button
              onClick={handleLogout}
              className="text-gray-600 hover:text-gray-900"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="text-gray-600 hover:text-gray-900">
              Login
            </Link>
            <Link
              to="/signup"
              className="rounded-md bg-purple-600 px-3 py-1.5 text-white hover:bg-purple-700"
            >
              Sign up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
