import { Link } from 'react-router-dom';
import { Truck, Search, User, Menu } from 'lucide-react';
import React from 'react';

const Header = React.memo(() => {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-2">
            <Truck className="w-8 h-8 text-blue-600" />
            <span className="text-xl font-bold tracking-tight text-blue-900">trucksales</span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-sm font-semibold hover:text-blue-600">Buy</Link>
            <Link to="/" className="text-sm font-semibold hover:text-blue-600">Sell</Link>
            <Link to="/" className="text-sm font-semibold hover:text-blue-600">Research</Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-gray-100 rounded-full">
            <Search className="w-5 h-5 text-gray-600" />
          </button>
          <button className="hidden md:flex items-center gap-2 px-4 py-2 text-sm font-semibold hover:bg-gray-100 rounded-lg">
            <User className="w-5 h-5" />
            Sign up / Login
          </button>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-700 transition-colors">
            Create ad
          </button>
          <button className="md:hidden p-2 hover:bg-gray-100 rounded-full">
            <Menu className="w-6 h-6 text-gray-600" />
          </button>
        </div>
      </div>
    </header>
  );
});

Header.displayName = 'Header';

export default Header;
