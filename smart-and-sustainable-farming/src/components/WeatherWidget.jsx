import React, { useState, useEffect } from 'react';

const WeatherWidget = ({ city = 'Delhi' }) => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);

  const API_KEY = 'f82ad94ba6dd3ef08c2f2f032ef25bd3';

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        );
        if (response.ok) {
          const data = await response.json();
          setWeather(data);
        }
      } catch (error) {
        console.error('Weather fetch error:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [city]);

  const getWeatherIcon = (condition) => {
    const icons = {
      Clear: '☀️',
      Clouds: '☁️',
      Rain: '🌧️',
      Drizzle: '🌦️',
      Thunderstorm: '⛈️',
      Snow: '❄️',
      Mist: '🌫️',
    };
    return icons[condition] || '🌤️';
  };

  if (loading) {
    return (
      <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow-lg p-6 text-white">
        <p className="text-center">Loading weather...</p>
      </div>
    );
  }

  if (!weather) {
    return null;
  }

  return (
    <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow-lg p-6 text-white">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold">{weather.name}</h3>
          <p className="text-sm text-blue-100">Current Weather</p>
        </div>
        <div className="text-5xl">
          {getWeatherIcon(weather.weather[0].main)}
        </div>
      </div>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-4xl font-bold">{Math.round(weather.main.temp)}°C</p>
          <p className="text-sm text-blue-100 capitalize">{weather.weather[0].description}</p>
        </div>
        <div className="text-right text-sm">
          <p className="mb-1">💧 {weather.main.humidity}%</p>
          <p>💨 {weather.wind.speed} m/s</p>
        </div>
      </div>
    </div>
  );
};

export default WeatherWidget;
