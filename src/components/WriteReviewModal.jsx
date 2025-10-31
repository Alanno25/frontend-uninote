import React, { useState } from 'react';
import { X, Star } from 'lucide-react';
// --- Review Modal Component ---
const WriteReviewModal = ({ product, onClose, onSubmit }) => {
    const [rating, setRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);
  
    const handleSubmit = () => {
      if (rating === 0) {
        // Don't alert, just show error inline (or do nothing)
        return;
      }
      onSubmit(product.id, rating);
    };
  
    return (
      <div className="fixed inset-0 bg-purple-600 z-[99] flex items-center justify-center text-white p-4">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-white hover:text-gray-200"
        >
          <X className="w-8 h-8" />
        </button>
        
        <div className="text-center">
          <h1 className="text-5xl font-bold mb-4">Write a Review</h1>
          <p className="text-xl text-purple-200 mb-8">
            Share your thoughts on the study sheet you purchased:
            <br />
            <strong className="text-white">{product.title}</strong>
          </p>
  
          {/* Star Rating Input */}
          <div className="mb-10">
            <label className="text-lg text-purple-200 block mb-4">Your Rating</label>
            <div className="flex justify-center space-x-2">
              {[...Array(5)].map((_, index) => {
                const starValue = index + 1;
                return (
                  <button
                    key={starValue}
                    onClick={() => setRating(starValue)}
                    onMouseEnter={() => setHoverRating(starValue)}
                    onMouseLeave={() => setHoverRating(0)}
                    className="transform transition-transform hover:scale-110"
                  >
                    <Star
                      className="w-12 h-12"
                      fill={starValue <= (hoverRating || rating) ? 'currentColor' : 'none'}
                      stroke="currentColor"
                    />
                  </button>
                );
              })}
            </div>
          </div>
  
          {/* Submit Button */}
          <button
            onClick={handleSubmit}
            className="bg-white text-purple-600 font-bold py-3 px-10 rounded-lg text-lg shadow-lg hover:bg-gray-100 transition-colors disabled:opacity-50"
            disabled={rating === 0}
          >
            Submit Review
          </button>
        </div>
      </div>
    );
  };
  export default WriteReviewModal;