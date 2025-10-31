import React from 'react';
// (ไฟล์นี้ยังไม่ต้อง import icon เพิ่ม)
// Page: SellerDashboard
// หน้าแดชบอร์ดสำหรับผู้ขาย
const SellerDashboard = ({ user, setPage }) => (
    <div className="flex-1 p-10">
      <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
      <p className="text-gray-400 mb-8">
        Welcome back, {user.name.split(' ')[0]}! Here's an overview of your seller activity.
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
            <p className="text-sm text-gray-400">Sheets Uploaded</p>
            <p className="text-4xl font-bold mt-2">{user.stats.uploaded}</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
            <p className="text-sm text-gray-400">Account Balance</p>
            <p className="text-4xl font-bold mt-2">${user.stats.balance.toFixed(2)}</p>
          </div>
        </div>
      </section>
  
      {/* Recent Activity (Seller) */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">Recent Activity</h2>
        <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-700">
              <tr>
                <th className="p-4 text-left">Date</th>
                <th className="p-4 text-left">Listing</th>
                <th className="p-4 text-left">Quantity Sold</th>
                <th className="p-4 text-left">Revenue</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-700">
                <td className="p-4">2024-07-20</td>
                <td className="p-4">Calculus I Notes</td>
                <td className="p-4">12</td>
                <td className="p-4">$90</td>
              </tr>
              <tr className="border-b border-gray-700">
                <td className="p-4">2024-07-18</td>
                <td className="p-4">Linear Algebra Cheat Sheet</td>
                <td className="p-4">25</td>
                <td className="p-4">$125</td>
              </tr>
              {/* Add more rows as needed */}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
  export default SellerDashboard;