import React from 'react';

const Events = () => {
  const events = [
    {
      id: 1,
      name: 'National Agriculture Expo 2025',
      date: 'November 15-17, 2025',
      location: 'Pragati Maidan, New Delhi',
      type: 'Expo',
      icon: '🎪',
      description: 'India\'s largest agriculture exhibition featuring latest farming technologies, machinery, and innovations.',
      organizer: 'Ministry of Agriculture',
      fee: 'Free Entry',
      attendees: '50,000+ expected'
    },
    {
      id: 2,
      name: 'Smart Farming Technology Summit',
      date: 'November 20, 2025',
      location: 'Bangalore International Convention Centre',
      type: 'Conference',
      icon: '🎤',
      description: 'Two-day summit on IoT, AI, and drone technology in agriculture with industry experts.',
      organizer: 'AgriTech India',
      fee: '₹2,500',
      attendees: '1,000+ delegates'
    },
    {
      id: 3,
      name: 'Organic Farming Workshop',
      date: 'November 25, 2025',
      location: 'Krishi Vigyan Kendra, Punjab',
      type: 'Workshop',
      icon: '🌱',
      description: 'Hands-on training on organic farming practices, composting, and natural pest control.',
      organizer: 'ICAR',
      fee: 'Free',
      attendees: '200 farmers'
    },
    {
      id: 4,
      name: 'Agricultural Drone Demonstration',
      date: 'December 1, 2025',
      location: 'Multiple locations across India',
      type: 'Demo',
      icon: '🚁',
      description: 'Live demonstration of agricultural drones for spraying, monitoring, and mapping.',
      organizer: 'Drone Manufacturers Association',
      fee: 'Free',
      attendees: 'Open to all'
    },
    {
      id: 5,
      name: 'Farmer-Scientist Interaction Meet',
      date: 'December 5, 2025',
      location: 'IARI, New Delhi',
      type: 'Meet',
      icon: '🤝',
      description: 'Direct interaction between farmers and agricultural scientists to discuss challenges and solutions.',
      organizer: 'IARI',
      fee: 'Free',
      attendees: '500 farmers'
    },
    {
      id: 6,
      name: 'Sustainable Agriculture Awareness Camp',
      date: 'December 10-12, 2025',
      location: 'Rural areas, Maharashtra',
      type: 'Camp',
      icon: '🏕️',
      description: 'Three-day awareness camp on water conservation, soil health, and sustainable practices.',
      organizer: 'State Agriculture Department',
      fee: 'Free',
      attendees: '2,000+ farmers'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">🎟️ Upcoming Events</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Agricultural expos, workshops, conferences, and awareness camps
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {events.map((event) => (
            <div key={event.id} className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow overflow-hidden">
              <div className="bg-gradient-to-r from-primary-500 to-primary-600 p-6 text-white">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-5xl">{event.icon}</span>
                  <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-bold">
                    {event.type}
                  </span>
                </div>
                <h3 className="text-2xl font-bold mb-2">{event.name}</h3>
                <div className="flex items-center text-primary-100 text-sm">
                  <span className="mr-4">📅 {event.date}</span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-start mb-4">
                  <span className="text-xl mr-2">📍</span>
                  <p className="text-gray-700">{event.location}</p>
                </div>

                <p className="text-gray-600 mb-4">{event.description}</p>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-xs text-gray-500 mb-1">Organizer</p>
                    <p className="text-sm font-semibold text-gray-900">{event.organizer}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-xs text-gray-500 mb-1">Entry Fee</p>
                    <p className="text-sm font-semibold text-gray-900">{event.fee}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <span>👥 {event.attendees}</span>
                </div>

                <button className="w-full bg-primary-600 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors">
                  Register Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Events;
