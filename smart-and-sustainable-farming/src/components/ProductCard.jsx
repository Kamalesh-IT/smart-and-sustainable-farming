import React from 'react';

const ProductCard = ({ product, onAddToCart }) => {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow p-6">
      <div className="text-6xl text-center mb-4">{product.image || '📦'}</div>
      
      {product.badge && (
        <span className="inline-block px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-bold mb-2">
          {product.badge}
        </span>
      )}
      
      <span className="px-2 py-1 bg-primary-100 text-primary-700 rounded text-xs font-medium">
        {product.category}
      </span>
      
      <h3 className="text-lg font-bold text-gray-900 mt-2 mb-1">{product.name}</h3>
      <p className="text-sm text-gray-600 mb-3">{product.description || product.unit}</p>
      
      {product.rating && (
        <div className="flex items-center mb-3">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <span key={i} className={`text-sm ${i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'}`}>
                ⭐
              </span>
            ))}
          </div>
          {product.reviews && (
            <span className="text-xs text-gray-600 ml-2">({product.reviews})</span>
          )}
        </div>
      )}

      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-2xl font-bold text-primary-600">₹{product.price}</p>
          {product.originalPrice && (
            <p className="text-sm text-gray-500 line-through">₹{product.originalPrice}</p>
          )}
        </div>
        {product.inStock !== false && (
          <span className="text-xs text-green-600 font-medium">In Stock</span>
        )}
      </div>

      {product.features && (
        <ul className="mb-4 space-y-1">
          {product.features.slice(0, 3).map((feature, idx) => (
            <li key={idx} className="text-xs text-gray-600 flex items-start">
              <span className="text-primary-500 mr-1">✓</span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      )}

      <button
        onClick={() => onAddToCart && onAddToCart(product)}
        className="w-full bg-primary-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-primary-700 transition-colors"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
