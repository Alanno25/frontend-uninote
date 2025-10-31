import React from 'react';
import ProductCard from '../components/ProductCard'; // Import คอมโพเนนต์การ์ด
// Page: MyPurchases
// หน้าแสดงรายการที่เคยซื้อ
const MyPurchases = ({ purchases, setPage, onOpenReviewModal }) => (
    <div className="flex-1 p-10">
      <h1 className="text-4xl font-bold mb-8">My Purchases</h1>
  
      {/* Purchased Sheets Grid */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-4">Purchased Sheets</h2>
        
        {purchases.flatMap(p => p.items).length === 0 ? (
          <p className="text-gray-400">You haven't purchased any sheets yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {purchases.flatMap(p => p.items).map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                onProductClick={() => setPage(`product-${item.id}`)}
                // V-- ส่ง function ให้ปุ่มใน ProductCard --V
                onReviewClick={() => onOpenReviewModal(item)}
              />
            ))}
          </div>
        )}
      </section>
  
      {/* Order History Table */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">Order History</h2>
        {purchases.length === 0 ? (
           <p className="text-gray-400">No order history found.</p>
        ) : (
          <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-700">
                <tr>
                  <th className="p-4 text-left">Order ID</th>
                  <th className="p-4 text-left">Date</th>
                  <th className="p-4 text-left">Total</th>
                  <th className="p-4 text-left">Status</th>
                </tr>
              </thead>
              <tbody>
                {purchases.map(order => (
                  <tr key={order.id} className="border-b border-gray-700">
                    <td className="p-4 text-purple-400">{order.id}</td>
                    <td className="p-4">{order.date}</td>
                    <td className="p-4">${order.total.toFixed(2)}</td>
                    <td className="p-4">
                      <span className="bg-gray-700 text-green-400 px-3 py-1 rounded-full text-sm font-medium">
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
  export default MyPurchases;