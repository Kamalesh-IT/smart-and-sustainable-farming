import React from 'react';

const Careers = () => {
  const jobs = [
    {
      id: 1,
      title: 'Agricultural Data Scientist',
      department: 'Technology',
      location: 'Bangalore, India',
      type: 'Full-time',
      experience: '3-5 years',
      description: 'Analyze agricultural data to develop AI models for crop recommendations and yield predictions.',
      requirements: ['Python, R, Machine Learning', 'Agricultural domain knowledge', 'Data visualization skills']
    },
    {
      id: 2,
      title: 'IoT Solutions Engineer',
      department: 'Technology',
      location: 'Pune, India',
      type: 'Full-time',
      experience: '2-4 years',
      description: 'Design and implement IoT sensor systems for smart farming applications.',
      requirements: ['IoT protocols (MQTT, LoRa)', 'Embedded systems', 'Cloud platforms (AWS/Azure)']
    },
    {
      id: 3,
      title: 'Agricultural Extension Officer',
      department: 'Field Operations',
      location: 'Multiple locations',
      type: 'Full-time',
      experience: '1-3 years',
      description: 'Work directly with farmers to provide training and support on modern farming practices.',
      requirements: ['Agriculture degree', 'Field experience', 'Local language proficiency']
    },
    {
      id: 4,
      title: 'Content Writer - Agriculture',
      department: 'Marketing',
      location: 'Remote',
      type: 'Full-time',
      experience: '2-3 years',
      description: 'Create educational content, blog posts, and guides for farmers.',
      requirements: ['Excellent writing skills', 'Agricultural knowledge', 'SEO understanding']
    },
    {
      id: 5,
      title: 'Full Stack Developer',
      department: 'Technology',
      location: 'Bangalore, India',
      type: 'Full-time',
      experience: '3-5 years',
      description: 'Develop and maintain web and mobile applications for the farming platform.',
      requirements: ['React, Node.js', 'Database management', 'API development']
    },
    {
      id: 6,
      title: 'Business Development Manager',
      department: 'Sales',
      location: 'Delhi, India',
      type: 'Full-time',
      experience: '5+ years',
      description: 'Build partnerships with government agencies, NGOs, and agricultural organizations.',
      requirements: ['B2B sales experience', 'Agricultural sector knowledge', 'Strong network']
    }
  ];

  const benefits = [
    { icon: '💰', title: 'Competitive Salary', description: 'Industry-leading compensation packages' },
    { icon: '🏥', title: 'Health Insurance', description: 'Comprehensive medical coverage for you and family' },
    { icon: '🏖️', title: 'Paid Time Off', description: '20 days annual leave plus public holidays' },
    { icon: '📚', title: 'Learning Budget', description: 'Annual budget for courses and conferences' },
    { icon: '🏠', title: 'Remote Work', description: 'Flexible work-from-home options' },
    { icon: '🚀', title: 'Career Growth', description: 'Clear progression paths and mentorship' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">💼 Careers</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Join our mission to transform agriculture with technology and empower millions of farmers
          </p>
        </div>

        {/* Why Join Us */}
        <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg shadow-xl p-12 text-white text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Why Join Smart Farming?</h2>
          <p className="text-xl text-primary-50 max-w-3xl mx-auto mb-8">
            Be part of a team that's making a real difference in farmers' lives across India
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <div className="text-4xl mb-3">🌾</div>
              <h3 className="text-xl font-bold mb-2">Impact</h3>
              <p className="text-primary-100">Help millions of farmers increase their income</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <div className="text-4xl mb-3">🚀</div>
              <h3 className="text-xl font-bold mb-2">Innovation</h3>
              <p className="text-primary-100">Work with cutting-edge AI and IoT technologies</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <div className="text-4xl mb-3">👥</div>
              <h3 className="text-xl font-bold mb-2">Team</h3>
              <p className="text-primary-100">Collaborate with passionate, talented people</p>
            </div>
          </div>
        </div>

        {/* Benefits */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Benefits & Perks</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, idx) => (
              <div key={idx} className="bg-white rounded-lg shadow-md p-6 text-center">
                <div className="text-5xl mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Open Positions */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Open Positions</h2>
          <div className="space-y-6">
            {jobs.map((job) => (
              <div key={job.id} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{job.title}</h3>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">
                        {job.department}
                      </span>
                      <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                        {job.type}
                      </span>
                      <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                        {job.experience}
                      </span>
                    </div>
                  </div>
                  <button className="bg-primary-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-primary-700 transition-colors">
                    Apply Now
                  </button>
                </div>

                <div className="flex items-center text-gray-600 mb-4">
                  <span className="mr-4">📍 {job.location}</span>
                </div>

                <p className="text-gray-700 mb-4">{job.description}</p>

                <div>
                  <p className="font-semibold text-gray-900 mb-2">Requirements:</p>
                  <ul className="space-y-1">
                    {job.requirements.map((req, idx) => (
                      <li key={idx} className="text-gray-600 flex items-start">
                        <span className="text-primary-500 mr-2">✓</span>
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 bg-primary-50 border border-primary-200 rounded-lg p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Don't See a Perfect Fit?</h3>
          <p className="text-gray-700 mb-6">
            We're always looking for talented people. Send us your resume and we'll keep you in mind for future opportunities.
          </p>
          <button className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors">
            Send Your Resume
          </button>
        </div>
      </div>
    </div>
  );
};

export default Careers;
