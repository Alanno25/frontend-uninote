import React from 'react';
import { ArrowLeft } from 'lucide-react';

// Page: ConfirmOrder
// หน้ายืนยันการสั่งซื้อ
const ConfirmOrder = ({ product, setPage, onConfirmOrder }) => {
  // ตรวจสอบว่ามีสินค้าหรือไม่
  if (!product) {
    return (
      <div className="container mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-8 text-white">
        <div className="bg-gray-800 rounded-lg shadow-lg p-8 text-center">
          <p className="text-xl text-gray-300">No product selected.</p>
          <button
            onClick={() => setPage('home')}
            className="mt-4 bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-6 rounded-lg transition-colors"
          >
            Go to Home
          </button>
        </div>
      </div>
    );
  }

  const subtotal = product.price;
  const tax = 0; // ไม่มีภาษี
  const total = subtotal + tax;

  return (
    <div className="container mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-8 text-white">
      <button
        onClick={() => setPage(`product-${product.id}`)}
        className="flex items-center text-gray-400 hover:text-white mb-6"
      >
        <ArrowLeft className="w-5 h-5 mr-2" />
        Back to Product
      </button>

      <h1 className="text-4xl font-bold mb-2">Order Summary</h1>
      <p className="text-gray-400 mb-8">Review your purchase</p>

      <div className="bg-gray-800 rounded-lg shadow-lg p-8">
        {/* Items */}
        <section className="mb-6">
          <h2 className="text-2xl font-semibold mb-4">Item</h2>
          <div className="flex items-center space-x-4">
            <img src={product.image} alt={product.title} className="w-16 h-16 object-cover rounded-md" />
            <div className="flex-1">
              <h3 className="text-lg font-medium">{product.title}</h3>
              <p className="text-sm text-gray-400">{product.author}</p>
            </div>
            <div className="text-right">
              <p className="text-lg font-semibold">${product.price.toFixed(2)}</p>
            </div>
          </div>
        </section>

        {/* Payment */}
        <section className="mb-6">
          <h2 className="text-2xl font-semibold mb-4">Payment</h2>
          <p className="text-gray-300">Credit Card</p>
        </section>

        {/* Delivery */}
        <section className="mb-6">
          <h2 className="text-2xl font-semibold mb-4">Delivery</h2>
          <p className="text-gray-300">Digital Download</p>
        </section>

        {/* Summary */}
        <section className="border-t border-gray-700 pt-6">
          <h2 className="text-2xl font-semibold mb-4">Summary</h2>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-400">Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Shipping</span>
              <span>Free</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Tax</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xl font-bold border-t border-gray-700 pt-4 mt-4">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </section>

        <button
          onClick={onConfirmOrder}
          className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-4 rounded-lg mt-8 transition-colors"
        >
          Confirm Order
        </button>
      </div>
    </div>
  );
};

export default ConfirmOrder;