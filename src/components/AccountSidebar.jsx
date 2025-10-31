import React from 'react';
import { LayoutDashboard, BookCopy, Settings } from 'lucide-react';
// Component: AccountSidebar
// แถบเมนูด้านข้างสำหรับหน้าบัญชีผู้ใช้
const AccountSidebar = ({ user, activePage, setPage }) => {
    const navItems = [
      { name: 'Dashboard', icon: LayoutDashboard, page: 'dashboard' },
      { name: 'My Study Sheets', icon: BookCopy, page: 'purchases' },
      { name: 'Settings', icon: Settings, page: 'settings' },
    ];
  
    return (
      <aside className="w-64 flex-shrink-0 bg-gray-800 p-6 min-h-screen">
        <div className="flex items-center space-x-4 mb-8">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div>
            <h2 className="text-lg font-semibold text-white">{user.name}</h2>
            <span className="text-sm text-gray-400">Buyer Account</span>
          </div>
        </div>
  
        <nav>
          <ul className="space-y-2">
            {navItems.map((item) => (
              <li key={item.name}>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    setPage(item.page);
                  }}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors
                    ${
                      activePage === item.page
                        ? 'bg-purple-600 text-white'
                        : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                    }
                  `}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        
        {/* Seller Toggle Button */}
         <div className="mt-8">
            <button
                onClick={() => setPage('seller-dashboard')}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-4 rounded-lg transition-colors"
              >
                Become Seller
              </button>
          </div>
      </aside>
    );
  };
  export default AccountSidebar;