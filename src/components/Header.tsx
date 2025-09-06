import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Menu, User, Globe } from 'lucide-react';

const Header: React.FC = () => {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <div className="text-2xl font-bold text-pink-500">StayScape</div>
          </Link>

          {/* Search Bar - Hidden on mobile */}
          <div className="hidden md:flex items-center bg-white border border-gray-300 rounded-full shadow-sm hover:shadow-md transition-shadow duration-200">
            <div className="flex items-center">
              <div className="px-6 py-2 border-r border-gray-300">
                <div className="text-sm font-medium text-gray-900">Anywhere</div>
              </div>
              <div className="px-6 py-2 border-r border-gray-300">
                <div className="text-sm font-medium text-gray-900">Any week</div>
              </div>
              <div className="px-6 py-2">
                <div className="text-sm text-gray-500">Add guests</div>
              </div>
              <div className="p-2">
                <div className="bg-pink-500 rounded-full p-2">
                  <Search className="w-4 h-4 text-white" />
                </div>
              </div>
            </div>
          </div>

          {/* Right side */}
          <div className="flex items-center space-x-4">
            <div className="hidden md:block">
              <Link
                to="/host"
                className="text-sm font-medium text-gray-900 hover:text-gray-600 transition-colors"
              >
                Become a Host
              </Link>
            </div>
            
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <Globe className="w-4 h-4 text-gray-700" />
            </button>

            {/* User menu */}
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center space-x-2 p-2 border border-gray-300 rounded-full hover:shadow-md transition-shadow"
              >
                <Menu className="w-4 h-4 text-gray-700" />
                <div className="w-8 h-8 bg-gray-500 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-white" />
                </div>
              </button>

              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2">
                  <Link
                    to="/profile"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Profile
                  </Link>
                  <Link
                    to="/trips"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Trips
                  </Link>
                  <Link
                    to="/wishlist"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Wishlists
                  </Link>
                  <hr className="my-2" />
                  <Link
                    to="/host"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Host your home
                  </Link>
                  <Link
                    to="/help"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Help
                  </Link>
                  <hr className="my-2" />
                  <button className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    Log out
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile search */}
      <div className="md:hidden px-4 pb-4">
        <div className="flex items-center bg-gray-100 rounded-full p-3">
          <Search className="w-5 h-5 text-gray-500 mr-3" />
          <input
            type="text"
            placeholder="Where are you going?"
            className="bg-transparent flex-1 outline-none text-sm"
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
