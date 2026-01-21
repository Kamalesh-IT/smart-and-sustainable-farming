import React, { useState } from 'react';
import useTranslation from '../hooks/useTranslation';

const Community = () => {
  const { t } = useTranslation();
  const [posts, setPosts] = useState([
    {
      id: 1,
      username: 'Rajesh Kumar',
      avatar: '👨‍🌾',
      question: 'What is the best time to plant tomatoes in North India?',
      date: '2 days ago',
      replies: 5,
      category: 'Vegetables'
    },
    {
      id: 2,
      username: 'Priya Sharma',
      avatar: '👩‍🌾',
      question: 'How can I control aphids on my chili plants organically?',
      date: '3 days ago',
      replies: 8,
      category: 'Pest Control'
    },
    {
      id: 3,
      username: 'Amit Patel',
      avatar: '👨‍🌾',
      question: 'Looking for advice on drip irrigation setup for 2 acres',
      date: '5 days ago',
      replies: 12,
      category: 'Technology'
    },
    {
      id: 4,
      username: 'Sunita Devi',
      avatar: '👩‍🌾',
      question: 'Best organic fertilizer for wheat crops?',
      date: '1 week ago',
      replies: 6,
      category: 'Fertilizers'
    },
    {
      id: 5,
      username: 'Vikram Singh',
      avatar: '👨‍🌾',
      question: 'Success story: Increased rice yield by 30% using SRI method',
      date: '1 week ago',
      replies: 15,
      category: 'Success Stories'
    },
    {
      id: 6,
      username: 'Meena Reddy',
      avatar: '👩‍🌾',
      question: 'Where can I get soil testing done in Maharashtra?',
      date: '2 weeks ago',
      replies: 4,
      category: 'Soil Health'
    }
  ]);

  const [newPost, setNewPost] = useState({
    username: '',
    question: '',
    category: 'General'
  });

  const [showForm, setShowForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const categories = [
    t('community.categories.all'),
    t('community.categories.vegetables'),
    t('community.categories.fruits'),
    t('community.categories.grains'),
    t('community.categories.pestControl'),
    t('community.categories.technology'),
    t('community.categories.fertilizers'),
    t('community.categories.soilHealth'),
    t('community.categories.successStories'),
    t('community.categories.general')
  ];

  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredPosts = selectedCategory === 'All' 
    ? posts 
    : posts.filter(post => post.category === selectedCategory);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newPost.username && newPost.question) {
      const post = {
        id: posts.length + 1,
        username: newPost.username,
        avatar: '👤',
        question: newPost.question,
        date: 'Just now',
        replies: 0,
        category: newPost.category
      };
      setPosts([post, ...posts]);
      setNewPost({ username: '', question: '', category: 'General' });
      setShowForm(false);
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{t('community.title')}</h1>
          <p className="text-lg text-gray-600">
            {t('community.subtitle')}
          </p>
        </div>

        {/* Success Message */}
        {submitted && (
          <div className="mb-6 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg">
            ✓ {t('community.successMessage')}
          </div>
        )}

        {/* Add Post Button */}
        <div className="mb-6">
          <button
            onClick={() => setShowForm(!showForm)}
            className="w-full md:w-auto bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors flex items-center justify-center"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            {t('community.askQuestion')}
          </button>
        </div>

        {/* New Post Form */}
        {showForm && (
          <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">{t('community.createPost')}</h3>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-gray-700 font-medium mb-2">{t('community.yourName')}</label>
                <input
                  type="text"
                  value={newPost.username}
                  onChange={(e) => setNewPost({ ...newPost, username: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder={t('community.namePlaceholder')}
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 font-medium mb-2">Category</label>
                <select
                  value={newPost.category}
                  onChange={(e) => setNewPost({ ...newPost, category: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  {categories.filter(cat => cat !== 'All').map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 font-medium mb-2">Your Question or Experience</label>
                <textarea
                  value={newPost.question}
                  onChange={(e) => setNewPost({ ...newPost, question: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  rows="4"
                  placeholder="Share your question or farming experience..."
                  required
                ></textarea>
              </div>
              <div className="flex gap-4">
                <button
                  type="submit"
                  className="bg-primary-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-primary-700 transition-colors"
                >
                  Post
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg font-semibold hover:bg-gray-400 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Category Filter */}
        <div className="mb-6 flex flex-wrap gap-2">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full font-medium transition-colors ${
                selectedCategory === category
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-primary-50'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Posts List */}
        <div className="space-y-4">
          {filteredPosts.map((post) => (
            <div
              key={post.id}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6"
            >
              <div className="flex items-start">
                <div className="text-4xl mr-4">{post.avatar}</div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-gray-900">{post.username}</h3>
                      <p className="text-sm text-gray-500">{post.date}</p>
                    </div>
                    <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm">
                      {post.category}
                    </span>
                  </div>
                  <p className="text-gray-700 mb-4">{post.question}</p>
                  <div className="flex items-center text-gray-600">
                    <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                    <span className="text-sm">{post.replies} replies</span>
                    <button className="ml-4 text-primary-600 hover:text-primary-700 font-medium text-sm">
                      View Discussion →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredPosts.length === 0 && (
          <div className="text-center py-12 bg-white rounded-lg">
            <p className="text-gray-500 text-lg">No posts found in this category.</p>
          </div>
        )}

        {/* Community Guidelines */}
        <div className="mt-12 bg-primary-50 rounded-lg p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Community Guidelines</h3>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start">
              <span className="text-primary-600 mr-2">✓</span>
              <span>Be respectful and supportive to fellow farmers</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-600 mr-2">✓</span>
              <span>Share accurate information and personal experiences</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-600 mr-2">✓</span>
              <span>Ask questions freely - there are no silly questions</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-600 mr-2">✓</span>
              <span>Help others by sharing your knowledge and success stories</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Community;
