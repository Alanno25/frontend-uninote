import React from 'react';
import { Plus, Minus, Trash2 } from 'lucide-react';
// Page: ShoppingCart
// หน้าตะกร้าสินค้า
const ShoppingCart = ({ cart, setPage, onUpdateQuantity, onRemoveFromCart }) => {
    const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const tax = subtotal * 0.0; // 0% tax as in screenshot
    const total = subtotal + tax;
  
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 text-white">
        <h1 className="text-4xl font-bold mb-8">Shopping Cart</h1>
        
        {cart.length === 0 ? (
          <div className="text-center text-gray-400">
            <p className="text-2xl mb-4">Your cart is empty.</p>
            <button
              onClick={() => setPage('home')}
              className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-lg transition-colors"
            >
              Go Shopping
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 bg-gray-800 rounded-lg shadow-lg">
              <table className="w-full">
                <thead className="border-b border-gray-700">
                  <tr>
                    <th className="text-left font-semibold p-4">Product</th>
                    <th className="text-left font-semibold p-4">Price</th>
                    <th className="text-left font-semibold p-4">Quantity</th>
                    <th className="text-left font-semibold p-4">Total</th>
                    <th className="p-4"></th>
                  </tr>
                </thead>
                <tbody>
                  {cart.map((item) => (
                    <tr key={item.id} className="border-b border-gray-700">
                      <td className="p-4 flex items-center space-x-4">
                        <img src={item.image} alt={item.title} className="w-16 h-16 object-cover rounded-md" />
                        <span>{item.title}</span>
                      </td>
                      <td className="p-4">${item.price.toFixed(2)}</td>
                      <td className="p-4">
                        <div className="flex items-center space-x-2">
                          <button onClick={() => onUpdateQuantity(item.id, item.quantity - 1)} className="p-1 rounded-full bg-gray-700 hover:bg-gray-600">
                            <Minus className="w-4 h-4" />
                          </button>
                          <span>{item.quantity}</span>
                          <button onClick={() => onUpdateQuantity(item.id, item.quantity + 1)} className="p-1 rounded-full bg-gray-700 hover:bg-gray-600">
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                      <td className="p-4">${(item.price * item.quantity).toFixed(2)}</td>
                      <td className="p-4 text-center">
                        <button onClick={() => onRemoveFromCart(item.id)} className="text-gray-400 hover:text-red-500">
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
  
            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-gray-800 rounded-lg shadow-lg p-6 sticky top-24">
                <h2 className="text-2xl font-semibold mb-6 border-b border-gray-700 pb-2">Order Summary</h2>
                <div className="space-y-4">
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
                <button
                  onClick={() => setPage('checkout')}
                  className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-4 rounded-lg mt-6 transition-colors"
                >
                  Checkout
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };
  export default ShoppingCart;