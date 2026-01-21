import React, { useState } from 'react';
import NewsCard from '../components/NewsCard';

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const articlesPerPage = 6;

  const articles = [
    {
      id: 1,
      title: 'The Future of Precision Agriculture: AI and Machine Learning',
      description: 'Discover how artificial intelligence and machine learning are revolutionizing farming practices, from crop monitoring to yield prediction and resource optimization.',
      image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80',
      date: 'October 12, 2025',
      category: 'Technology',
      author: 'Dr. Rajesh Kumar'
    },
    {
      id: 2,
      title: 'Organic Farming: A Sustainable Path to Better Yields',
      description: 'Learn about the benefits of organic farming, including improved soil health, reduced environmental impact, and premium market prices for organic produce.',
      image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=800&q=80',
      date: 'October 10, 2025',
      category: 'Organic Farming',
      author: 'Priya Sharma'
    },
    {
      id: 3,
      title: 'Water Conservation Techniques Every Farmer Should Know',
      description: 'Explore effective water conservation methods including drip irrigation, rainwater harvesting, and mulching to optimize water usage in agriculture.',
      image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80',
      date: 'October 8, 2025',
      category: 'Sustainability',
      author: 'Amit Patel'
    },
    {
      id: 4,
      title: 'Drone Technology in Modern Farming: A Complete Guide',
      description: 'Understand how drones are being used for crop monitoring, pest detection, precision spraying, and field mapping to increase efficiency and reduce costs.',
      image: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800&q=80',
      date: 'October 5, 2025',
      category: 'Technology',
      author: 'Vikram Singh'
    },
    {
      id: 5,
      title: 'Crop Rotation: Ancient Wisdom for Modern Agriculture',
      description: 'Learn how crop rotation improves soil fertility, reduces pest problems, and increases overall farm productivity with practical implementation strategies.',
      image: 'https://images.unsplash.com/photo-1560493676-04071c5f467b?w=800&q=80',
      date: 'October 3, 2025',
      category: 'Best Practices',
      author: 'Sunita Devi'
    },
    {
      id: 6,
      title: 'Government Schemes 2025: New Benefits for Farmers',
      description: 'Stay updated on the latest government schemes, subsidies, and financial support programs available for farmers across India in 2025.',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80',
      date: 'October 1, 2025',
      category: 'Policy',
      author: 'Meena Reddy'
    },
    {
      id: 7,
      title: 'Integrated Pest Management: Natural Solutions for Pest Control',
      description: 'Discover eco-friendly pest management strategies that reduce chemical usage while effectively protecting crops from pests and diseases.',
      image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&q=80',
      date: 'September 28, 2025',
      category: 'Best Practices',
      author: 'Dr. Anil Kumar'
    },
    {
      id: 8,
      title: 'Smart Irrigation Systems: Save Water, Increase Profits',
      description: 'Explore automated irrigation technologies that optimize water usage based on soil moisture, weather forecasts, and crop requirements.',
      image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80',
      date: 'September 25, 2025',
      category: 'Technology',
      author: 'Ramesh Gupta'
    },
    {
      id: 9,
      title: 'Soil Health Management: Foundation of Productive Farming',
      description: 'Learn about soil testing, nutrient management, and practices to maintain and improve soil health for sustainable agriculture.',
      image: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?w=800&q=80',
      date: 'September 22, 2025',
      category: 'Sustainability',
      author: 'Kavita Singh'
    },
    {
      id: 10,
      title: 'Vertical Farming: The Future of Urban Agriculture',
      description: 'Explore how vertical farming is revolutionizing food production in urban areas with controlled environment agriculture and hydroponics.',
      image: 'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=800&q=80',
      date: 'September 20, 2025',
      category: 'Innovation',
      author: 'Sanjay Verma'
    },
    {
      id: 11,
      title: 'Climate-Smart Agriculture: Adapting to Changing Weather',
      description: 'Strategies for farmers to adapt to climate change, including drought-resistant varieties, weather forecasting, and risk management.',
      image: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?w=800&q=80',
      date: 'September 18, 2025',
      category: 'Sustainability',
      author: 'Dr. Neha Joshi'
    },
    {
      id: 12,
      title: 'Blockchain in Agriculture: Transparency from Farm to Fork',
      description: 'Understand how blockchain technology is creating transparent supply chains, ensuring fair prices, and building consumer trust.',
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80',
      date: 'September 15, 2025',
      category: 'Technology',
      author: 'Arjun Malhotra'
    }
  ];

  const categories = ['All', ...new Set(articles.map(article => article.category))];

  const filteredArticles = selectedCategory === 'All'
    ? articles
    : articles.filter(article => article.category === selectedCategory);

  // Pagination
  const indexOfLastArticle = currentPage * articlesPerPage;
  const indexOfFirstArticle = indexOfLastArticle - articlesPerPage;
  const currentArticles = filteredArticles.slice(indexOfFirstArticle, indexOfLastArticle);
  const totalPages = Math.ceil(filteredArticles.length / articlesPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">📰 Farming Blog & News</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Stay updated with the latest articles, news, and insights on modern agriculture and sustainable farming
          </p>
        </div>

        {/* Featured Article */}
        <div className="bg-white rounded-lg shadow-xl overflow-hidden mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="h-64 md:h-auto">
              <img
                src={articles[0].image}
                alt={articles[0].title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-8 flex flex-col justify-center">
              <span className="inline-block px-3 py-1 bg-primary-600 text-white rounded-full text-sm font-medium mb-4 w-fit">
                Featured Article
              </span>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                {articles[0].title}
              </h2>
              <p className="text-gray-600 mb-4">
                {articles[0].description}
              </p>
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-500">
                  <p>By {articles[0].author}</p>
                  <p>{articles[0].date}</p>
                </div>
                <button className="bg-primary-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-primary-700 transition-colors">
                  Read More
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Category Filter */}
        <div className="mb-8 flex flex-wrap gap-2 justify-center">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => {
                setSelectedCategory(category);
                setCurrentPage(1);
              }}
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

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {currentArticles.map((article) => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center space-x-2">
            <button
              onClick={() => paginate(currentPage - 1)}
              disabled={currentPage === 1}
              className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            {[...Array(totalPages)].map((_, index) => (
              <button
                key={index + 1}
                onClick={() => paginate(index + 1)}
                className={`px-4 py-2 rounded-lg ${
                  currentPage === index + 1
                    ? 'bg-primary-600 text-white'
                    : 'bg-white border border-gray-300 hover:bg-gray-50'
                }`}
              >
                {index + 1}
              </button>
            ))}
            <button
              onClick={() => paginate(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        )}

        {/* Newsletter Subscription */}
        <div className="mt-12 bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg shadow-lg p-8 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">Subscribe to Our Newsletter</h2>
          <p className="text-xl mb-6 text-primary-50">
            Get the latest farming tips, news, and updates delivered to your inbox
          </p>
          <div className="max-w-md mx-auto flex flex-col sm:flex-row gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:ring-2 focus:ring-white focus:outline-none"
            />
            <button className="bg-white text-primary-700 px-8 py-3 rounded-lg font-semibold hover:bg-primary-50 transition-colors">
              Subscribe
            </button>
          </div>
        </div>

        {/* Popular Topics */}
        <div className="mt-12 bg-white rounded-lg shadow-md p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Popular Topics</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['Smart Farming', 'Organic Methods', 'Water Management', 'Crop Protection', 'Soil Health', 'Market Trends', 'Government Schemes', 'Climate Change'].map((topic, index) => (
              <div key={index} className="bg-primary-50 rounded-lg p-4 text-center hover:bg-primary-100 transition-colors cursor-pointer">
                <p className="font-medium text-gray-900">{topic}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;
