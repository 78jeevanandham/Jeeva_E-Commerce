import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { ShoppingCart, Store, Info, Home } from 'lucide-react';

export default function Navbar() {
  const { cart } = useContext(CartContext);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50 px-4 md:px-8 py-4 flex justify-between items-center">
      
      {/* LEFT SIDE: Brand Logo + Primary Navigation Links */}
      <div className="flex items-center gap-6 md:gap-8">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2 font-black text-lg md:text-xl text-indigo-600 tracking-tight">
          <Store size={24} /> <span>MyStore</span>
        </Link>
        
        {/* Navigation Links (About before Home) */}
        <div className="flex items-center gap-4 md:gap-6 border-l pl-4 md:pl-6 border-gray-200">
          
          
          
          {/* 1. Home Link */}
          <Link to="/" className="flex items-center gap-1.5 text-sm font-bold text-gray-600 hover:text-indigo-600 transition">
            {/* Mobile/Tablet: Show Icon | Laptop/Desktop: Hide Icon */}
            <span className="lg:hidden" title="Home">
              <Home size={20} />
            </span>
            {/* Mobile/Tablet: Hide Text | Laptop/Desktop: Show Text */}
            <span className="hidden lg:inline">Home</span>
          </Link>

          {/* 2. About Link */}
          <Link to="/about" className="flex items-center gap-1.5 text-sm font-bold text-gray-600 hover:text-indigo-600 transition">
            {/* Mobile/Tablet: Show Icon | Laptop/Desktop: Hide Icon */}
            <span className="lg:hidden" title="About Us">
              <Info size={20} />
            </span>
            {/* Mobile/Tablet: Hide Text | Laptop/Desktop: Show Text */}
            <span className="hidden lg:inline">About</span>
          </Link>
          
        </div>
      </div>
      
      {/* RIGHT SIDE: Cart Status Badge */}
      <div className="flex items-center">
        <Link to="/cart" className="relative p-2 text-gray-700 hover:text-indigo-600 transition">
          <ShoppingCart size={24} />
          {totalItems > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
              {totalItems}
            </span>
          )}
        </Link>
      </div>

    </nav>
  );
}