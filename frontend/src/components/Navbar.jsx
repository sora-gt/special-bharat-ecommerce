import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Navbar = ({ onOpenCart }) => {
  const { cartCount } = useCart();
  const navigate = useNavigate();
  
  // State to hold user info
  const [userInfo, setUserInfo] = useState(null);

  // Check for logged-in user on load
  useEffect(() => {
    const user = localStorage.getItem('userInfo');
    if (user) {
      setUserInfo(JSON.parse(user));
    }
  }, []);

  const logoutHandler = () => {
    localStorage.removeItem('userInfo');
    setUserInfo(null);
    navigate('/login');
  };

  return (
    <header className="w-full shadow-sm sticky top-0 z-50 bg-white">
      {/* Top Bar */}
      <div className="bg-orange-500 text-white text-[10px] md:text-xs py-2 px-4 md:px-8 flex justify-between items-center">
        <span>📞 +91 9669 143 100 | ✉️ support@specialbharat.com</span>
        <span className="hidden sm:inline">🌟 Empowering Special Needs Families</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex justify-between items-center gap-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <div className="bg-orange-500 text-white p-1.5 rounded-lg">
            <span className="text-xl">🏪</span>
          </div>
          <h1 className="text-lg md:text-xl font-black text-gray-900 tracking-tight">Special Bharat</h1>
        </Link>

        {/* Navigation - Desktop */}
        <nav className="hidden lg:flex items-center gap-8 font-bold text-sm text-gray-600 uppercase tracking-widest">
          <Link to="/" className="hover:text-orange-500 transition">Home</Link>
          <Link to="/shop" className="hover:text-orange-500 transition">Shop</Link>
          <Link to="/resources" className="hover:text-orange-500 transition">Resources</Link>
          <Link to="/contact" className="text-gray-600 hover:text-orange-500 font-medium transition-colors">Contact</Link>
        </nav>

        {/* User Actions */}
        <div className="flex items-center gap-3 md:gap-6">
          {userInfo ? (
            <div className="flex items-center gap-4">
              <div className="hidden md:block text-right">
                <p className="text-[10px] text-gray-400 font-bold uppercase">Welcome</p>
                <p className="text-sm font-black text-gray-900">{userInfo.name}</p>
              </div>
              <button 
                onClick={logoutHandler}
                className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-xl text-xs font-bold transition"
              >
                LOGOUT
              </button>
            </div>
          ) : (
            <Link 
              to="/login" 
              className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-xl text-xs font-bold shadow-lg shadow-orange-500/20 transition"
            >
              LOGIN
            </Link>
          )}

          {/* Cart Icon */}
          <button onClick={onOpenCart} className="relative p-2 bg-gray-50 rounded-xl hover:bg-gray-100 transition group">
            <span className="text-xl">🛒</span>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-black h-5 w-5 flex items-center justify-center rounded-full border-2 border-white shadow-sm">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;