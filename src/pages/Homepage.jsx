import React from 'react';
import ProductCard from '../components/ProductCard'; // <--- Import
const HomePage = ({ products, setPage }) => (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h2 className="text-3xl font-bold text-white mb-6">Recommended Sheets</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onProductClick={() => setPage(`product-${product.id}`)}
          />
        ))}
      </div>
    </div>
  );
  export default HomePage;