import React from 'react';

const ResearchUpdates = () => {
  const research = [
    {
      id: 1,
      title: 'AI-Powered Crop Disease Detection Using Drone Imagery',
      date: 'October 10, 2025',
      category: 'Artificial Intelligence',
      summary: 'New AI algorithms can detect crop diseases with 95% accuracy using drone-captured images, enabling early intervention and reducing crop losses.',
      institution: 'ICAR - Indian Agricultural Research Institute',
      impact: 'High',
      readTime: '5 min'
    },
    {
      id: 2,
      title: 'Drought-Resistant Rice Varieties for Climate Change',
      date: 'October 5, 2025',
      category: 'Crop Development',
      summary: 'Scientists develop new rice varieties that can survive with 30% less water, crucial for drought-prone regions.',
      institution: 'International Rice Research Institute',
      impact: 'Very High',
      readTime: '7 min'
    },
    {
      id: 3,
      title: 'Nano-Fertilizers: The Future of Precision Agriculture',
      date: 'September 28, 2025',
      category: 'Soil Science',
      summary: 'Nano-fertilizers show 40% better nutrient absorption compared to conventional fertilizers, reducing environmental impact.',
      institution: 'IARI, New Delhi',
      impact: 'High',
      readTime: '6 min'
    },
    {
      id: 4,
      title: 'Blockchain for Agricultural Supply Chain Transparency',
      date: 'September 20, 2025',
      category: 'Technology',
      summary: 'Blockchain technology ensures traceability from farm to consumer, improving farmer income and food safety.',
      institution: 'IIT Bombay',
      impact: 'Medium',
      readTime: '4 min'
    },
    {
      id: 5,
      title: 'Vertical Farming: Growing More with Less Space',
      date: 'September 15, 2025',
      category: 'Urban Agriculture',
      summary: 'Vertical farming techniques can produce 10x more yield per square meter using hydroponics and LED lighting.',
      institution: 'CSIR-NBRI, Lucknow',
      impact: 'High',
      readTime: '8 min'
    },
    {
      id: 6,
      title: 'Biological Pest Control Using Beneficial Insects',
      date: 'September 10, 2025',
      category: 'Pest Management',
      summary: 'Research shows that introducing natural predators can reduce pesticide use by 60% while maintaining crop health.',
      institution: 'NBAIR, Bangalore',
      impact: 'High',
      readTime: '5 min'
    }
  ];

  const categories = ['All', ...new Set(research.map(r => r.category))];
  const [selectedCategory, setSelectedCategory] = React.useState('All');

  const filteredResearch = selectedCategory === 'All' 
    ? research 
    : research.filter(r => r.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">🔬 Research Updates</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Latest agricultural research, innovations, and breakthrough technologies
          </p>
        </div>

        {/* Category Filter */}
        <div className="mb-8 flex flex-wrap gap-2 justify-center">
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

        {/* Research Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredResearch.map((item) => (
            <div key={item.id} className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow p-6">
              <div className="flex items-start justify-between mb-3">
                <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-xs font-medium">
                  {item.category}
                </span>
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                  item.impact === 'Very High' ? 'bg-red-100 text-red-700' :
                  item.impact === 'High' ? 'bg-orange-100 text-orange-700' :
                  'bg-yellow-100 text-yellow-700'
                }`}>
                  {item.impact} Impact
                </span>
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
              <p className="text-gray-600 mb-4">{item.summary}</p>

              <div className="flex items-center text-sm text-gray-500 mb-4">
                <span className="mr-4">📅 {item.date}</span>
                <span className="mr-4">⏱️ {item.readTime}</span>
              </div>

              <div className="border-t pt-4 flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-500">Institution</p>
                  <p className="text-sm font-medium text-gray-900">{item.institution}</p>
                </div>
                <button className="bg-primary-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-primary-700 transition-colors text-sm">
                  Read More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ResearchUpdates;
