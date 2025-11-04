import React from 'react';
import { CheckCircle, Settings } from 'lucide-react';
// Page: BuyerDashboard
// หน้าแดชบอร์ดสำหรับผู้ซื้อ
const BuyerDashboard = ({ user, setPage }) => (
    <div className="flex-1 p-10">
      <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
      <p className="text-gray-400 mb-8">
        Welcome back, {user.name.split(' ')[0]}! Here's an overview of your account activity.
      </p>
  
      {/* Quick Stats */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Quick Stats</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
            <p className="text-sm text-gray-400">Total Sheets Purchased</p>
            <p className="text-4xl font-bold mt-2">{user.stats.purchased}</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
            <p className="text-sm text-gray-400">Account Balance</p>
            <p className="text-4xl font-bold mt-2">${user.stats.balance.toFixed(2)}</p>
          </div>
        </div>
      </section>
  
      {/* Recent Activity */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Recent Activity</h2>
        <div className="bg-gray-800 p-6 rounded-lg shadow-lg space-y-4">
          <div className="flex items-center space-x-3">
            <CheckCircle className="w-5 h-5 text-purple-400" />
            <p>Purchased "Advanced Calculus Notes" <span className="text-gray-400">2 days ago</span></p>
          </div>
          <div className="flex items-center space-x-3">
            <CheckCircle className="w-5 h-5 text-purple-400" />
            <p>Purchased "Linear Algebra Notes" <span className="text-gray-400">1 week ago</span></p>
          </div>
          <div className="flex items-center space-x-3">
            <Settings className="w-5 h-5 text-gray-400" />
            <p>Account Balance Updated <span className="text-gray-400">2 weeks ago</span></p>
          </div>
        </div>
      </section>
  
      {/* Quick Links */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">Quick Links</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <button
            onClick={() => setPage('purchases')}
            className="bg-gray-800 p-6 rounded-lg shadow-lg text-left hover:bg-gray-700 transition-colors"
          >
            View Purchased Sheets
          </button>
          <button
            onClick={() => {}}
            className="bg-gray-800 p-6 rounded-lg shadow-lg text-left hover:bg-gray-700 transition-colors"
          >
            Check Account Balance
          </button>
          <button
            onClick={() => setPage('settings')}
            className="bg-gray-800 p-6 rounded-lg shadow-lg text-left hover:bg-gray-700 transition-colors"
          >
            Go to Settings
          </button>
          <button
            onClick={() => setPage('seller-dashboard')}
            className="bg-purple-600 p-6 rounded-lg shadow-lg text-left hover:bg-purple-700 transition-colors font-semibold"
          >
            Become Seller
          </button>
        </div>
      </section>
    </div>
  );
  export default BuyerDashboard;