import React, { useState } from 'react';
import useTranslation from '../hooks/useTranslation';

const WeatherInfo = () => {
  const { t } = useTranslation();
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Note: Replace with your actual OpenWeatherMap API key
  const API_KEY = 'f82ad94ba6dd3ef08c2f2f032ef25bd3';

  const fetchWeather = async (e) => {
    e.preventDefault();
    if (!city.trim()) return;

    setLoading(true);
    setError('');
    setWeather(null);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      
      if (!response.ok) {
        throw new Error(t('weather.cityNotFound'));
      }

      const data = await response.json();
      setWeather(data);
    } catch (err) {
      setError(err.message || t('weather.fetchError'));
    } finally {
      setLoading(false);
    }
  };

  const getWeatherIcon = (condition) => {
    const icons = {
      Clear: '☀️',
      Clouds: '☁️',
      Rain: '🌧️',
      Drizzle: '🌦️',
      Thunderstorm: '⛈️',
      Snow: '❄️',
      Mist: '🌫️',
      Smoke: '💨',
      Haze: '🌫️',
      Dust: '💨',
      Fog: '🌫️',
    };
    return icons[condition] || '🌤️';
  };

  const getFarmingAdvice = (temp, humidity, condition) => {
    const advice = [];
    
    if (temp > 35) {
      advice.push(`⚠️ ${t('weather.advice.highTemp')}`);
    } else if (temp < 10) {
      advice.push(`❄️ ${t('weather.advice.lowTemp')}`);
    }
    
    if (humidity > 80) {
      advice.push(`💧 ${t('weather.advice.highHumidity')}`);
    } else if (humidity < 30) {
      advice.push(`🌵 ${t('weather.advice.lowHumidity')}`);
    }
    
    if (condition === 'Rain' || condition === 'Thunderstorm') {
      advice.push(`🌧️ ${t('weather.advice.rainy')}`);
    } else if (condition === 'Clear') {
      advice.push(`☀️ ${t('weather.advice.clear')}`);
    }
    
    return advice;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-primary-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">🌦️ {t('weather.title')}</h1>
          <p className="text-lg text-gray-600">
            {t('weather.subtitle')}
          </p>
        </div>

        {/* Search Form */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <form onSubmit={fetchWeather} className="flex flex-col sm:flex-row gap-4">
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder={t('weather.searchPlaceholder')}
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-lg"
            />
            <button
              type="submit"
              disabled={loading}
              className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {loading ? t('weather.searching') : t('weather.getWeather')}
            </button>
          </form>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-6 py-4 rounded-lg mb-8">
            <p className="font-semibold">⚠️ {error}</p>
            <p className="text-sm mt-1">
              {t('weather.apiKeyNote')}
            </p>
          </div>
        )}

        {/* Weather Display */}
        {weather && (
          <div className="space-y-6">
            {/* Main Weather Card */}
            <div className="bg-white rounded-lg shadow-lg p-8">
              <div className="text-center mb-6">
                <h2 className="text-3xl font-bold text-gray-900 mb-2">
                  {weather.name}, {weather.sys.country}
                </h2>
                <p className="text-gray-600">{new Date().toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}</p>
              </div>

              <div className="flex flex-col md:flex-row items-center justify-around gap-8">
                {/* Temperature */}
                <div className="text-center">
                  <div className="text-8xl mb-4">
                    {getWeatherIcon(weather.weather[0].main)}
                  </div>
                  <div className="text-5xl font-bold text-gray-900 mb-2">
                    {Math.round(weather.main.temp)}°C
                  </div>
                  <p className="text-xl text-gray-600 capitalize">
                    {weather.weather[0].description}
                  </p>
                </div>

                {/* Weather Details */}
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-blue-50 rounded-lg p-4 text-center">
                    <div className="text-3xl mb-2">💧</div>
                    <p className="text-sm text-gray-600 mb-1">{t('weather.weatherLabels.humidity')}</p>
                    <p className="text-2xl font-bold text-gray-900">{weather.main.humidity}%</p>
                  </div>
                  <div className="bg-blue-50 rounded-lg p-4 text-center">
                    <div className="text-3xl mb-2">💨</div>
                    <p className="text-sm text-gray-600 mb-1">{t('weather.weatherLabels.windSpeed')}</p>
                    <p className="text-2xl font-bold text-gray-900">{weather.wind.speed} m/s</p>
                  </div>
                  <div className="bg-blue-50 rounded-lg p-4 text-center">
                    <div className="text-3xl mb-2">🌡️</div>
                    <p className="text-sm text-gray-600 mb-1">{t('weather.weatherLabels.feelsLike')}</p>
                    <p className="text-2xl font-bold text-gray-900">{Math.round(weather.main.feels_like)}°C</p>
                  </div>
                  <div className="bg-blue-50 rounded-lg p-4 text-center">
                    <div className="text-3xl mb-2">🔽</div>
                    <p className="text-sm text-gray-600 mb-1">{t('weather.weatherLabels.pressure')}</p>
                    <p className="text-2xl font-bold text-gray-900">{weather.main.pressure} hPa</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Farming Advice */}
            <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg shadow-lg p-6 text-white">
              <h3 className="text-2xl font-bold mb-4 flex items-center">
                <span className="text-3xl mr-3">🌾</span>
                {t('weather.farmingAdvice')}
              </h3>
              <div className="space-y-3">
                {getFarmingAdvice(
                  weather.main.temp,
                  weather.main.humidity,
                  weather.weather[0].main
                ).map((tip, index) => (
                  <div key={index} className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                    <p className="text-lg">{tip}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Additional Info */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white rounded-lg shadow p-4 text-center">
                <div className="text-3xl mb-2">🌅</div>
                <p className="text-sm text-gray-600 mb-1">{t('weather.weatherLabels.sunrise')}</p>
                <p className="font-semibold text-gray-900">
                  {new Date(weather.sys.sunrise * 1000).toLocaleTimeString('en-US', { 
                    hour: '2-digit', 
                    minute: '2-digit' 
                  })}
                </p>
              </div>
              <div className="bg-white rounded-lg shadow p-4 text-center">
                <div className="text-3xl mb-2">🌇</div>
                <p className="text-sm text-gray-600 mb-1">{t('weather.weatherLabels.sunset')}</p>
                <p className="font-semibold text-gray-900">
                  {new Date(weather.sys.sunset * 1000).toLocaleTimeString('en-US', { 
                    hour: '2-digit', 
                    minute: '2-digit' 
                  })}
                </p>
              </div>
              <div className="bg-white rounded-lg shadow p-4 text-center">
                <div className="text-3xl mb-2">👁️</div>
                <p className="text-sm text-gray-600 mb-1">{t('weather.weatherLabels.visibility')}</p>
                <p className="font-semibold text-gray-900">
                  {(weather.visibility / 1000).toFixed(1)} km
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Info Box */}
        {!weather && !error && (
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <div className="text-6xl mb-4">🌤️</div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-3">
              {t('weather.getWeatherInfo')}
            </h3>
            <p className="text-gray-600 mb-6">
              {t('weather.weatherInfoDesc')}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
              <div className="bg-primary-50 rounded-lg p-4">
                <div className="text-2xl mb-2">📊</div>
                <h4 className="font-semibold text-gray-900 mb-1">{t('weather.features.realTimeData')}</h4>
                <p className="text-sm text-gray-600">{t('weather.features.realTimeDataDesc')}</p>
              </div>
              <div className="bg-primary-50 rounded-lg p-4">
                <div className="text-2xl mb-2">🌾</div>
                <h4 className="font-semibold text-gray-900 mb-1">{t('weather.features.farmingTips')}</h4>
                <p className="text-sm text-gray-600">{t('weather.features.farmingTipsDesc')}</p>
              </div>
              <div className="bg-primary-50 rounded-lg p-4">
                <div className="text-2xl mb-2">⏰</div>
                <h4 className="font-semibold text-gray-900 mb-1">{t('weather.features.planActivities')}</h4>
                <p className="text-sm text-gray-600">{t('weather.features.planActivitiesDesc')}</p>
              </div>
            </div>
          </div>
        )}

        {/* API Key Notice */}
        <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-lg p-6">
          <h4 className="font-semibold text-gray-900 mb-2 flex items-center">
            <span className="text-2xl mr-2">🔑</span>
            {t('weather.setupInstructions')}
          </h4>
          <p className="text-gray-700 mb-2">
            {t('weather.setupDesc')}
          </p>
          <p className="text-gray-700">
            {t('weather.apiConfigured')}
          </p>
        </div>
      </div>
    </div>
  );
};

export default WeatherInfo;
