import React from 'react';
import { Search, ShoppingCart as CartIcon, User } from 'lucide-react';
const Header = ({ setPage, cartItemCount, user, searchQuery, setSearchQuery }) => ( // <-- 7. ACCEPT PROPS
  <header className="bg-gray-900 border-b border-gray-700 sticky top-0 z-50">
    <nav className="container mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
      {/* Logo */}
      <div className="flex-shrink-0 flex items-center">
        <h1
          className="text-white text-2xl font-bold cursor-pointer"
          onClick={() => setPage('home')}
        >
          UNINOTE
        </h1> 
      </div>

      {/* Search Bar */}
      <div className="flex-1 max-w-lg ml-8 hidden md:block">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Search"
            className="w-full bg-gray-800 text-white placeholder-gray-400 border border-gray-700 rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            value={searchQuery} // <-- 8. SET VALUE
            onChange={(e) => setSearchQuery(e.target.value)} // <-- 9. SET ONCHANGE
          />
        </div>
      </div>

      {/* Nav Links & Icons */}
      <div className="flex items-center space-x-6">
        <a
          href="#"
          onClick={(e) => { e.preventDefault(); setPage('home'); }}
          className="text-gray-300 hover:text-white transition-colors"
        >
          Home
        </a>
        <a
          href="#"
          onClick={(e) => { e.preventDefault(); setPage('upload'); }}
          className="text-gray-300 hover:text-white transition-colors"
        >
          Sell
        </a>
        <a
          href="#"
          onClick={(e) => e.preventDefault()}
          className="text-gray-300 hover:text-white transition-colors"
        >
          About Us
        </a>
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setPage('cart')}
            className="relative text-gray-300 hover:text-white"
            aria-label="Shopping Cart"
          >
            <CartIcon className="h-6 w-6" />
            {cartItemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-purple-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {cartItemCount}
              </span>
            )}
          </button>
          <button
            onClick={() => setPage('dashboard')}
            className="text-gray-300 hover:text-white"
            aria-label="User Account"
          >
            <img
              src={user.avatar}
              alt="User Avatar"
              className="h-8 w-8 rounded-full object-cover"
            />
          </button>
        </div>
      </div>
    </nav>
  </header>
);
  export default Header;