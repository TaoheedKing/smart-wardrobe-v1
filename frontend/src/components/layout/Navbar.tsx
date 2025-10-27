import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { LogOut, Home, ShoppingBag, Shirt, Cloud, User } from 'lucide-react';
import { Button } from '@/components/common/Button';

export function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <Link to="/dashboard" className="flex items-center text-xl font-bold text-primary-600">
              <Shirt className="mr-2" size={24} />
              Smart Wardrobe
            </Link>

            {user && (
              <div className="hidden sm:ml-8 sm:flex sm:space-x-4">
                <Link
                  to="/dashboard"
                  className="inline-flex items-center px-3 py-2 text-sm font-medium text-gray-700 hover:text-primary-600 transition-colors"
                >
                  <Home size={18} className="mr-2" />
                  Dashboard
                </Link>
                <Link
                  to="/wardrobe"
                  className="inline-flex items-center px-3 py-2 text-sm font-medium text-gray-700 hover:text-primary-600 transition-colors"
                >
                  <ShoppingBag size={18} className="mr-2" />
                  Wardrobe
                </Link>
                <Link
                  to="/outfits"
                  className="inline-flex items-center px-3 py-2 text-sm font-medium text-gray-700 hover:text-primary-600 transition-colors"
                >
                  <Shirt size={18} className="mr-2" />
                  Outfits
                </Link>
                <Link
                  to="/recommendations"
                  className="inline-flex items-center px-3 py-2 text-sm font-medium text-gray-700 hover:text-primary-600 transition-colors"
                >
                  <Cloud size={18} className="mr-2" />
                  Recommendations
                </Link>
              </div>
            )}
          </div>

          {user && (
            <div className="flex items-center space-x-4">
              <Link
                to="/profile"
                className="inline-flex items-center text-sm font-medium text-gray-700 hover:text-primary-600"
              >
                <User size={18} className="mr-2" />
                {user.firstName}
              </Link>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut size={16} className="mr-2" />
                Logout
              </Button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
