import React from 'react';
import { Star } from 'lucide-react';
// ใช้สำหรับแสดงผลดาวเรตติ้ง
const StarRating = ({ rating, totalReviews }) => {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
  
    return (
      <div className="flex items-center space-x-2">
        <div className="flex text-purple-400">
          {[...Array(fullStars)].map((_, i) => (
            <Star key={`full-${i}`} fill="currentColor" className="w-5 h-5" />
          ))}
          {halfStar && <Star key="half" fill="currentColor" className="w-5 h-5" />}
          {[...Array(emptyStars)].map((_, i) => (
            <Star key={`empty-${i}`} className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" />
          ))}
        </div>
        {totalReviews !== undefined && totalReviews > 0 && (
          <span className="text-gray-400 text-sm">
            {rating.toFixed(1)} ({totalReviews} reviews)
          </span>
        )}
         {totalReviews !== undefined && totalReviews === 0 && (
          <span className="text-gray-400 text-sm">
            No reviews yet
          </span>
        )}
      </div>
    );
  };
  export default StarRating;