import React, { useState } from 'react';

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { type: 'bot', text: 'Hello! 👋 I\'m your Smart Farming Assistant. How can I help you today?' }
  ]);
  const [input, setInput] = useState('');

  const faqs = {
    'rice': 'Rice grows best in clayey soil with good water retention. Needs 20-35°C temperature and 100-200cm rainfall.',
    'wheat': 'Wheat prefers loamy soil with good drainage. Ideal temperature is 10-25°C. Requires moderate rainfall.',
    'organic': 'Organic farming uses natural fertilizers like compost, vermicompost, and neem cake. Avoid chemical pesticides.',
    'irrigation': 'Drip irrigation saves 40-70% water. Install emitters near plant roots for efficient water delivery.',
    'pest': 'Use IPM strategies: Neem oil spray, pheromone traps, and biological control before chemicals.',
    'loan': 'Check Kisan Credit Card (KCC) for agricultural loans at 7% interest. Visit your nearest bank.',
    'subsidy': 'PMKSY offers 40-55% subsidy on drip/sprinkler systems. Apply through state agriculture portal.',
    'weather': 'Check our Weather page for real-time forecasts and farming advice based on conditions.',
    'price': 'Visit Market Prices page for daily crop rates across different mandis in India.',
    'training': 'We offer free and paid training programs. Check Training Programs page for upcoming sessions.'
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = { type: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);

    const lowerInput = input.toLowerCase();
    let botResponse = 'I\'m not sure about that. Please try asking about: crops (rice, wheat), organic farming, irrigation, pest control, loans, subsidies, weather, or market prices.';

    for (const [key, value] of Object.entries(faqs)) {
      if (lowerInput.includes(key)) {
        botResponse = value;
        break;
      }
    }

    setTimeout(() => {
      setMessages(prev => [...prev, { type: 'bot', text: botResponse }]);
    }, 500);

    setInput('');
  };

  const quickQuestions = [
    'How to grow rice?',
    'Organic farming tips',
    'Drip irrigation benefits',
    'Government subsidies'
  ];

  return (
    <>
      {/* Chat Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 w-16 h-16 bg-primary-600 text-white rounded-full shadow-lg hover:bg-primary-700 transition-all hover:scale-110 z-50 flex items-center justify-center"
        >
          <span className="text-3xl">💬</span>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-96 h-[500px] bg-white rounded-lg shadow-2xl z-50 flex flex-col">
          {/* Header */}
          <div className="bg-primary-600 text-white p-4 rounded-t-lg flex items-center justify-between">
            <div className="flex items-center">
              <span className="text-2xl mr-2">🤖</span>
              <div>
                <h3 className="font-bold">Farming Assistant</h3>
                <p className="text-xs text-primary-100">Always here to help</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white hover:text-primary-100 text-2xl"
            >
              ✕
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-lg ${
                    msg.type === 'user'
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  <p className="text-sm">{msg.text}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Questions */}
          {messages.length === 1 && (
            <div className="px-4 pb-2">
              <p className="text-xs text-gray-600 mb-2">Quick questions:</p>
              <div className="flex flex-wrap gap-2">
                {quickQuestions.map((q, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setInput(q);
                      setTimeout(() => handleSend(), 100);
                    }}
                    className="text-xs bg-primary-50 text-primary-700 px-3 py-1 rounded-full hover:bg-primary-100"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="p-4 border-t">
            <div className="flex space-x-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask me anything..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
              <button
                onClick={handleSend}
                className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors"
              >
                Send
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatBot;
