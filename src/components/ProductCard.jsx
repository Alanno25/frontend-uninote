import React from 'react';
// (ไฟล์นี้ไม่ต้อง import icon หรือ component อื่น)
// Component: ProductCard
// การ์ดแสดงสินค้าแต่ละชิ้น
const ProductCard = ({ product, onProductClick, onReviewClick }) => (
    <div
      className="bg-gray-800 rounded-lg overflow-hidden shadow-lg flex flex-col"
    >
      <div
        onClick={onProductClick}
        className="cursor-pointer"
      >
        <img src={product.image} alt={product.title} className="w-full h-48 object-cover" />
        <div className="p-4">
          <h3 className="text-lg font-semibold text-white truncate">{product.title}</h3>
          <p className="text-sm text-gray-400">{product.author}</p>
          <p className="text-lg font-bold text-purple-400 mt-2">${product.price.toFixed(2)}</p>
        </div>
      </div>
      {/* ปุ่มสำหรับเขียนรีวิว (จะแสดงผลเฉพาะเมื่อถูกเรียกใช้จากหน้า MyPurchases) */}
      {onReviewClick && (
        <div className="border-t border-gray-700 p-3 mt-auto">
          <button
            onClick={onReviewClick}
            className="w-full text-center text-sm text-purple-400 hover:text-purple-300 font-medium"
          >
            Write a Review
          </button>
        </div>
      )}
    </div>
  );
  export default ProductCard;