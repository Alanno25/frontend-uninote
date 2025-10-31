import React from 'react';
import { ArrowLeft } from 'lucide-react';
import StarRating from '../components/StarRating'; // Import คอมโพเนนต์ดาว
// Page: ProductDetail
// หน้ารายละเอียดสินค้า
const ProductDetail = ({ product, setPage, onAddToCart, onOpenReviewModal }) => {
    // --- FIX ---
    // This prevents the 'reduce' error on products with no reviews
    const reviews = product.reviews || [];
  
    const totalReviews = reviews.reduce((acc, r) => acc + r.count, 0);
    const avgRating =
      totalReviews > 0 // ป้องกันการหารด้วยศูนย์
        ? reviews.reduce((acc, r) => acc + r.rating * r.count, 0) /
          totalReviews
        : 0;
    // --- END FIX ---
  
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 text-white">
        <button
          onClick={() => setPage('home')}
          className="flex items-center text-gray-400 hover:text-white mb-4"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to sheets
        </button>
  
        <div className="mb-6">
          <span className="text-sm text-gray-400">
            Study Materials / {product.subject} / {product.course}
          </span>
          <h1 className="text-4xl font-bold text-white mt-2">{product.title}</h1>
          <p className="text-gray-300 mt-2 max-w-3xl">{product.description}</p>
        </div>
  
        <div className="bg-gray-800 rounded-lg shadow-lg p-6 mb-8">
          <img
            src={product.image}
            alt={product.title}
            className="w-full max-w-4xl mx-auto h-auto object-contain rounded-md"
          />
        </div>
  
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Left Column: Details & TOC */}
          <div className="md:col-span-2">
            {/* Details */}
            <section>
              <h2 className="text-2xl font-semibold mb-4 border-b border-gray-700 pb-2">Details</h2>
              <div className="grid grid-cols-2 gap-4 text-gray-300">
                <div>
                  <strong className="text-gray-400 block">Subject</strong>
                  {product.subject}
                </div>
                <div>
                  <strong className="text-gray-400 block">Course</strong>
                  {product.course}
                </div>
                <div>
                  <strong className="text-gray-400 block">Year</strong>
                  {product.year}
                </div>
                <div>
                  <strong className="text-gray-400 block">Pages</strong>
                  {product.pages}
                </div>
                <div>
                  <strong className="text-gray-400 block">Author</strong>
                  {product.author}
                </div>
                <div>
                  <strong className="text-gray-400 block">Published</strong>
                  {product.published}
                </div>
              </div>
            </section>
  
            {/* Table of Contents */}
            <section className="mt-8">
              <h2 className="text-2xl font-semibold mb-4 border-b border-gray-700 pb-2">Table of Contents</h2>
              {(product.toc && product.toc.length > 0) ? (
                <ul className="list-disc list-inside space-y-2 text-gray-300">
                  {product.toc.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-400">No table of contents provided.</p>
              )}
            </section>
  
            {/* Reviews */}
            <section className="mt-8">
              <div className="flex justify-between items-center mb-4 border-b border-gray-700 pb-2">
                <h2 className="text-2xl font-semibold">Reviews</h2>
                {/* V-- ปุ่มเขียนรีวิวที่เพิ่มเข้ามา --V */}
                <button
                  onClick={() => onOpenReviewModal(product)}
                  className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-5 rounded-lg transition-colors"
                >
                  Write a Review
                </button>
              </div>
              
              <div className="flex items-start">
                <div className="mr-8">
                  <div className="text-5xl font-bold">{avgRating.toFixed(1)}</div>
                  <StarRating rating={avgRating} totalReviews={totalReviews} />
                </div>
                <div className="flex-1">
                  {reviews.map((review) => ( // MODIFIED: ใช้ 'reviews' (ตัวแปรที่ปลอดภัย)
                    <div key={review.rating} className="flex items-center space-x-2">
                      <span className="text-sm text-gray-400">{review.rating} star</span>
                      <div className="w-full bg-gray-700 rounded-full h-2.5">
                        <div
                          className="bg-purple-500 h-2.5 rounded-full"
                          style={{ width: `${(review.count / totalReviews) * 100}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-gray-400 w-10 text-right">
                        {totalReviews > 0 ? Math.round((review.count / totalReviews) * 100) : 0}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
  
          {/* Right Column: Price & Actions */}
          <div className="md:col-span-1">
            <div className="bg-gray-800 rounded-lg shadow-lg p-6 sticky top-24">
              <div className="text-3xl font-bold text-white mb-4">
                Price: ${product.price.toFixed(2)}
              </div>
              <button
                onClick={() => onAddToCart(product)}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-4 rounded-lg transition-colors"
              >
                Add to Cart
              </button>
              <button
                onClick={() => {
                  onAddToCart(product);
                  setPage('checkout');
                }}
                className="w-full bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 px-4 rounded-lg mt-4 transition-colors"
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };
  export default ProductDetail;