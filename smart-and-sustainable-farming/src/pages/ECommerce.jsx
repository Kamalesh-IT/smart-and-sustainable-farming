import React, { useState } from 'react';

const ECommerce = () => {
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const products = [
    {
      id: 1,
      name: 'Organic Vermicompost',
      category: 'Fertilizers',
      price: 350,
      unit: '10 kg',
      image: '🪱',
      rating: 4.5,
      reviews: 245,
      inStock: true
    },
    {
      id: 2,
      name: 'NPK Fertilizer (19:19:19)',
      category: 'Fertilizers',
      price: 850,
      unit: '25 kg',
      image: '🧪',
      rating: 4.3,
      reviews: 189,
      inStock: true
    },
    {
      id: 3,
      name: 'Hybrid Tomato Seeds',
      category: 'Seeds',
      price: 450,
      unit: '100g',
      image: '🍅',
      rating: 4.7,
      reviews: 312,
      inStock: true
    },
    {
      id: 4,
      name: 'Wheat Seeds (HD-2967)',
      category: 'Seeds',
      price: 2500,
      unit: '50 kg',
      image: '🌾',
      rating: 4.6,
      reviews: 156,
      inStock: true
    },
    {
      id: 5,
      name: 'Soil Moisture Sensor',
      category: 'Sensors',
      price: 2800,
      unit: 'piece',
      image: '📡',
      rating: 4.4,
      reviews: 98,
      inStock: true
    },
    {
      id: 6,
      name: 'pH Meter Digital',
      category: 'Sensors',
      price: 1200,
      unit: 'piece',
      image: '🔬',
      rating: 4.2,
      reviews: 134,
      inStock: true
    },
    {
      id: 7,
      name: 'Drip Irrigation Kit',
      category: 'Irrigation',
      price: 4500,
      unit: '1 acre',
      image: '💧',
      rating: 4.8,
      reviews: 267,
      inStock: true
    },
    {
      id: 8,
      name: 'Sprinkler Set',
      category: 'Irrigation',
      price: 1800,
      unit: 'set of 4',
      image: '🚿',
      rating: 4.5,
      reviews: 178,
      inStock: true
    },
    {
      id: 9,
      name: 'Neem Oil Organic',
      category: 'Pesticides',
      price: 380,
      unit: '1 liter',
      image: '🌿',
      rating: 4.6,
      reviews: 223,
      inStock: true
    },
    {
      id: 10,
      name: 'Pheromone Traps',
      category: 'Pesticides',
      price: 650,
      unit: 'pack of 10',
      image: '🪤',
      rating: 4.4,
      reviews: 145,
      inStock: true
    },
    {
      id: 11,
      name: 'Garden Sprayer',
      category: 'Tools',
      price: 1200,
      unit: '16 liter',
      image: '🧴',
      rating: 4.3,
      reviews: 189,
      inStock: true
    },
    {
      id: 12,
      name: 'Pruning Shears',
      category: 'Tools',
      price: 450,
      unit: 'piece',
      image: '✂️',
      rating: 4.5,
      reviews: 201,
      inStock: true
    }
  ];

  const categories = ['All', ...new Set(products.map(p => p.category))];
  const filteredProducts = selectedCategory === 'All' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item => 
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, change) => {
    setCart(cart.map(item => {
      if (item.id === productId) {
        const newQuantity = item.quantity + change;
        return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">🛒 Farm Store</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Quality agricultural products delivered to your doorstep
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-3">
            <div className="mb-6 flex flex-wrap gap-2">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full font-medium transition-colors ${
                    selectedCategory === category
                      ? 'bg-primary-600 text-white'
                      : 'bg-white text-gray-700 hover:bg-primary-50 shadow-sm'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <div key={product.id} className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow p-6">
                  <div className="text-6xl text-center mb-4">{product.image}</div>
                  <span className="px-2 py-1 bg-primary-100 text-primary-700 rounded text-xs font-medium">
                    {product.category}
                  </span>
                  <h3 className="text-lg font-bold text-gray-900 mt-2 mb-1">{product.name}</h3>
                  <p className="text-sm text-gray-600 mb-3">{product.unit}</p>
                  
                  <div className="flex items-center mb-3">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className={`text-sm ${i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'}`}>
                          ⭐
                        </span>
                      ))}
                    </div>
                    <span className="text-xs text-gray-600 ml-2">({product.reviews})</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-2xl font-bold text-primary-600">₹{product.price}</p>
                      {product.inStock && (
                        <p className="text-xs text-green-600">In Stock</p>
                      )}
                    </div>
                    <button
                      onClick={() => addToCart(product)}
                      className="bg-primary-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-primary-700 transition-colors"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6 sticky top-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Shopping Cart</h3>
              
              {cart.length === 0 ? (
                <div className="text-center py-8">
                  <div className="text-5xl mb-3">🛒</div>
                  <p className="text-gray-600">Your cart is empty</p>
                </div>
              ) : (
                <>
                  <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
                    {cart.map((item) => (
                      <div key={item.id} className="border-b pb-4">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-900 text-sm">{item.name}</h4>
                            <p className="text-xs text-gray-600">{item.unit}</p>
                          </div>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-red-500 hover:text-red-700 text-sm"
                          >
                            ✕
                          </button>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => updateQuantity(item.id, -1)}
                              className="w-6 h-6 bg-gray-200 rounded flex items-center justify-center hover:bg-gray-300"
                            >
                              -
                            </button>
                            <span className="font-medium">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, 1)}
                              className="w-6 h-6 bg-gray-200 rounded flex items-center justify-center hover:bg-gray-300"
                            >
                              +
                            </button>
                          </div>
                          <p className="font-bold text-primary-600">₹{item.price * item.quantity}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border-t pt-4 mb-4">
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-700">Subtotal:</span>
                      <span className="font-semibold">₹{cartTotal}</span>
                    </div>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-700">Delivery:</span>
                      <span className="font-semibold text-green-600">Free</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total:</span>
                      <span className="text-primary-600">₹{cartTotal}</span>
                    </div>
                  </div>

                  <button className="w-full bg-primary-600 text-white py-3 rounded-lg font-bold hover:bg-primary-700 transition-colors">
                    Proceed to Checkout
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ECommerce;
