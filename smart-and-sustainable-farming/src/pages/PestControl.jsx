import React, { useState } from 'react';

const PestControl = () => {
  const [selectedPest, setSelectedPest] = useState(null);

  const commonPests = [
    {
      id: 1,
      name: 'Aphids',
      icon: '🐛',
      type: 'Insect',
      crops: 'Vegetables, fruits, flowers',
      damage: 'Sucks plant sap, spreads viruses, causes leaf curl',
      signs: 'Sticky honeydew, curled leaves, stunted growth',
      organic: ['Neem oil spray', 'Ladybugs', 'Garlic spray', 'Water spray'],
      chemical: ['Imidacloprid', 'Acetamiprid'],
      prevention: 'Remove weeds, use reflective mulch, encourage natural predators'
    },
    {
      id: 2,
      name: 'Whiteflies',
      icon: '🦟',
      type: 'Insect',
      crops: 'Tomato, cotton, vegetables',
      damage: 'Sucks sap, transmits viruses, reduces yield',
      signs: 'White flies under leaves, yellowing, sticky residue',
      organic: ['Yellow sticky traps', 'Neem oil', 'Insecticidal soap'],
      chemical: ['Thiamethoxam', 'Spiromesifen'],
      prevention: 'Use resistant varieties, remove infected plants early'
    },
    {
      id: 3,
      name: 'Caterpillars',
      icon: '🐛',
      type: 'Insect',
      crops: 'Cabbage, tomato, cotton',
      damage: 'Eats leaves, fruits, and stems',
      signs: 'Holes in leaves, droppings, visible larvae',
      organic: ['Bt spray', 'Hand picking', 'Neem cake', 'Bird perches'],
      chemical: ['Chlorantraniliprole', 'Emamectin benzoate'],
      prevention: 'Crop rotation, pheromone traps, remove egg masses'
    },
    {
      id: 4,
      name: 'Fruit Flies',
      icon: '🪰',
      type: 'Insect',
      crops: 'Mango, guava, citrus',
      damage: 'Lays eggs in fruits, causes rotting',
      signs: 'Puncture marks, maggots in fruit, premature drop',
      organic: ['Protein bait traps', 'Fruit bagging', 'Sanitation'],
      chemical: ['Malathion bait', 'Spinosad'],
      prevention: 'Collect fallen fruits, use traps before fruiting'
    },
    {
      id: 5,
      name: 'Thrips',
      icon: '🦠',
      type: 'Insect',
      crops: 'Onion, chili, flowers',
      damage: 'Scrapes plant tissue, spreads viruses',
      signs: 'Silver streaks on leaves, distorted growth',
      organic: ['Blue sticky traps', 'Neem oil', 'Predatory mites'],
      chemical: ['Fipronil', 'Dimethoate'],
      prevention: 'Remove weeds, use mulch, maintain field hygiene'
    },
    {
      id: 6,
      name: 'Stem Borers',
      icon: '🪱',
      type: 'Insect',
      crops: 'Rice, sugarcane, maize',
      damage: 'Bores into stems, causes dead hearts',
      signs: 'Wilting, dead hearts, exit holes in stems',
      organic: ['Trichogramma wasps', 'Pheromone traps', 'Stem clipping'],
      chemical: ['Cartap hydrochloride', 'Chlorpyrifos'],
      prevention: 'Early planting, resistant varieties, remove stubble'
    },
    {
      id: 7,
      name: 'Leaf Miners',
      icon: '🍃',
      type: 'Insect',
      crops: 'Tomato, beans, leafy vegetables',
      damage: 'Larvae mine between leaf layers',
      signs: 'Serpentine trails on leaves, reduced photosynthesis',
      organic: ['Remove affected leaves', 'Neem oil', 'Parasitic wasps'],
      chemical: ['Abamectin', 'Cyromazine'],
      prevention: 'Use row covers, maintain plant health'
    },
    {
      id: 8,
      name: 'Root-Knot Nematodes',
      icon: '🪱',
      type: 'Nematode',
      crops: 'Vegetables, tobacco, cotton',
      damage: 'Forms galls on roots, reduces nutrient uptake',
      signs: 'Stunted growth, wilting, root galls',
      organic: ['Marigold intercropping', 'Neem cake', 'Crop rotation'],
      chemical: ['Carbofuran', 'Phorate'],
      prevention: 'Use resistant varieties, soil solarization'
    },
    {
      id: 9,
      name: 'Mealybugs',
      icon: '🐜',
      type: 'Insect',
      crops: 'Cotton, citrus, vegetables',
      damage: 'Sucks sap, secretes honeydew, attracts ants',
      signs: 'White cottony masses, sooty mold, stunted growth',
      organic: ['Alcohol spray', 'Neem oil', 'Ladybugs'],
      chemical: ['Buprofezin', 'Thiamethoxam'],
      prevention: 'Prune infected parts, encourage natural enemies'
    },
    {
      id: 10,
      name: 'Spider Mites',
      icon: '🕷️',
      type: 'Mite',
      crops: 'Cotton, vegetables, fruits',
      damage: 'Sucks cell contents, causes yellowing',
      signs: 'Fine webbing, stippled leaves, bronze color',
      organic: ['Water spray', 'Neem oil', 'Predatory mites'],
      chemical: ['Propargite', 'Spiromesifen'],
      prevention: 'Maintain humidity, avoid water stress'
    }
  ];

  const ipmStrategies = [
    {
      strategy: 'Cultural Control',
      icon: '🌾',
      methods: [
        'Crop rotation to break pest cycles',
        'Timely planting and harvesting',
        'Proper spacing for air circulation',
        'Field sanitation and weed removal',
        'Use of resistant varieties'
      ]
    },
    {
      strategy: 'Mechanical Control',
      icon: '🪤',
      methods: [
        'Hand picking of pests',
        'Sticky traps (yellow, blue)',
        'Light traps for night-flying insects',
        'Bird perches in fields',
        'Barriers and row covers'
      ]
    },
    {
      strategy: 'Biological Control',
      icon: '🐞',
      methods: [
        'Release of natural predators',
        'Parasitic wasps (Trichogramma)',
        'Ladybugs for aphid control',
        'Bt (Bacillus thuringiensis) spray',
        'Encourage beneficial insects'
      ]
    },
    {
      strategy: 'Chemical Control',
      icon: '💉',
      methods: [
        'Use only when necessary',
        'Follow recommended dosage',
        'Rotate different chemicals',
        'Observe pre-harvest intervals',
        'Use selective pesticides'
      ]
    }
  ];

  const smartTechnologies = [
    {
      tech: 'AI-Based Pest Detection',
      icon: '🤖',
      description: 'Mobile apps that identify pests from photos using AI',
      examples: 'Plantix, Agrio, Crop Doctor',
      benefits: 'Early detection, accurate identification, treatment recommendations'
    },
    {
      tech: 'Pheromone Traps',
      icon: '📡',
      description: 'Attract and trap specific pests using sex pheromones',
      examples: 'Fruit fly traps, stem borer traps',
      benefits: 'Species-specific, monitoring tool, reduces chemical use'
    },
    {
      tech: 'Drone Surveillance',
      icon: '🚁',
      description: 'Aerial monitoring to detect pest infestations early',
      examples: 'Multispectral imaging, thermal cameras',
      benefits: 'Large area coverage, early detection, precise mapping'
    },
    {
      tech: 'IoT Sensors',
      icon: '📱',
      description: 'Smart sensors monitor pest activity and environmental conditions',
      examples: 'Insect counters, weather stations',
      benefits: 'Real-time alerts, data-driven decisions, automated responses'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">🦟 Pest Control & Management</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Learn about common agricultural pests, their identification, damage symptoms, 
            and modern integrated pest management strategies
          </p>
        </div>

        {/* Hero Section */}
        <div className="bg-gradient-to-r from-red-600 to-red-700 rounded-lg shadow-xl p-12 text-white text-center mb-12">
          <div className="text-6xl mb-6">🛡️</div>
          <h2 className="text-3xl font-bold mb-4">Integrated Pest Management (IPM)</h2>
          <p className="text-xl text-red-50 max-w-3xl mx-auto">
            Combine multiple strategies to control pests effectively while minimizing environmental impact 
            and reducing chemical dependency
          </p>
        </div>

        {/* Common Pests */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Common Agricultural Pests</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {commonPests.map((pest) => (
              <div
                key={pest.id}
                className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all cursor-pointer p-6"
                onClick={() => setSelectedPest(selectedPest === pest.id ? null : pest.id)}
              >
                <div className="flex items-center mb-4">
                  <span className="text-5xl mr-4">{pest.icon}</span>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{pest.name}</h3>
                    <span className="text-sm text-primary-600 font-medium">{pest.type}</span>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <p className="text-sm font-semibold text-gray-700 mb-1">Affects:</p>
                    <p className="text-sm text-gray-600">{pest.crops}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-700 mb-1">Damage:</p>
                    <p className="text-sm text-red-600">{pest.damage}</p>
                  </div>
                  
                  {selectedPest === pest.id && (
                    <>
                      <div className="pt-3 border-t">
                        <p className="text-sm font-semibold text-gray-700 mb-2">Signs:</p>
                        <p className="text-sm text-gray-600 mb-3">{pest.signs}</p>
                        
                        <p className="text-sm font-semibold text-green-700 mb-2">🌿 Organic Control:</p>
                        <ul className="space-y-1 mb-3">
                          {pest.organic.map((method, idx) => (
                            <li key={idx} className="text-sm text-gray-600 flex items-start">
                              <span className="text-green-500 mr-2">✓</span>
                              <span>{method}</span>
                            </li>
                          ))}
                        </ul>
                        
                        <p className="text-sm font-semibold text-blue-700 mb-2">💊 Chemical Control:</p>
                        <ul className="space-y-1 mb-3">
                          {pest.chemical.map((chem, idx) => (
                            <li key={idx} className="text-sm text-gray-600 flex items-start">
                              <span className="text-blue-500 mr-2">•</span>
                              <span>{chem}</span>
                            </li>
                          ))}
                        </ul>
                        
                        <div className="bg-yellow-50 rounded-lg p-3">
                          <p className="text-sm font-semibold text-yellow-900 mb-1">Prevention:</p>
                          <p className="text-sm text-yellow-800">{pest.prevention}</p>
                        </div>
                      </div>
                    </>
                  )}
                </div>
                
                <button className="mt-4 text-primary-600 text-sm font-medium hover:text-primary-700">
                  {selectedPest === pest.id ? 'Show Less ▲' : 'Show More ▼'}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* IPM Strategies */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
            Integrated Pest Management (IPM) Strategies
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ipmStrategies.map((ipm, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6">
                <div className="text-5xl mb-4 text-center">{ipm.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">{ipm.strategy}</h3>
                <ul className="space-y-2">
                  {ipm.methods.map((method, idx) => (
                    <li key={idx} className="text-sm text-gray-600 flex items-start">
                      <span className="text-primary-500 mr-2 mt-0.5">✓</span>
                      <span>{method}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Smart Technologies */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Smart Pest Detection Technologies</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {smartTechnologies.map((tech, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center mb-4">
                  <span className="text-5xl mr-4">{tech.icon}</span>
                  <h3 className="text-xl font-bold text-gray-900">{tech.tech}</h3>
                </div>
                <p className="text-gray-600 mb-3">{tech.description}</p>
                <div className="bg-primary-50 rounded-lg p-3 mb-3">
                  <p className="text-sm font-semibold text-primary-900 mb-1">Examples:</p>
                  <p className="text-sm text-primary-800">{tech.examples}</p>
                </div>
                <div className="bg-green-50 rounded-lg p-3">
                  <p className="text-sm font-semibold text-green-900 mb-1">Benefits:</p>
                  <p className="text-sm text-green-800">{tech.benefits}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Safety Guidelines */}
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-12">
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center text-lg">
            <span className="text-2xl mr-2">⚠️</span>
            Pesticide Safety Guidelines
          </h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-gray-700">
            <li className="flex items-start">
              <span className="text-red-500 mr-2 mt-1">⚠</span>
              <span>Always read and follow label instructions carefully</span>
            </li>
            <li className="flex items-start">
              <span className="text-red-500 mr-2 mt-1">⚠</span>
              <span>Wear protective equipment (gloves, mask, goggles)</span>
            </li>
            <li className="flex items-start">
              <span className="text-red-500 mr-2 mt-1">⚠</span>
              <span>Never mix different pesticides unless recommended</span>
            </li>
            <li className="flex items-start">
              <span className="text-red-500 mr-2 mt-1">⚠</span>
              <span>Observe pre-harvest intervals before harvesting</span>
            </li>
            <li className="flex items-start">
              <span className="text-red-500 mr-2 mt-1">⚠</span>
              <span>Store pesticides in original containers, away from food</span>
            </li>
            <li className="flex items-start">
              <span className="text-red-500 mr-2 mt-1">⚠</span>
              <span>Dispose of empty containers properly, never reuse</span>
            </li>
            <li className="flex items-start">
              <span className="text-red-500 mr-2 mt-1">⚠</span>
              <span>Spray during calm weather, avoid windy conditions</span>
            </li>
            <li className="flex items-start">
              <span className="text-red-500 mr-2 mt-1">⚠</span>
              <span>Keep children and animals away from treated areas</span>
            </li>
          </ul>
        </div>

        {/* Tips Section */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center text-lg">
            <span className="text-2xl mr-2">💡</span>
            Pro Tips for Effective Pest Control
          </h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-gray-700">
            <li className="flex items-start">
              <span className="text-primary-500 mr-2 mt-1">✓</span>
              <span>Monitor fields regularly to detect pests early</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-500 mr-2 mt-1">✓</span>
              <span>Use economic threshold levels before spraying</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-500 mr-2 mt-1">✓</span>
              <span>Prefer organic methods for minor infestations</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-500 mr-2 mt-1">✓</span>
              <span>Rotate pesticides to prevent resistance</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-500 mr-2 mt-1">✓</span>
              <span>Maintain field hygiene to reduce pest habitat</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-500 mr-2 mt-1">✓</span>
              <span>Use pheromone traps for monitoring and mass trapping</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default PestControl;
