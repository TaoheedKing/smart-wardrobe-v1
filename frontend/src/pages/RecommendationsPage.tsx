import { useState, useEffect } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { WeatherWidget } from '@/components/weather/WeatherWidget';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import weatherService from '@/services/weather.service';
import { useAuth } from '@/context/AuthContext';
import { Recommendation, WeatherForecast } from '@/types';

export function RecommendationsPage() {
  const { user } = useAuth();
  const [recommendation, setRecommendation] = useState<Recommendation | null>(null);
  const [forecast, setForecast] = useState<WeatherForecast[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRecommendations();
  }, []);

  const loadRecommendations = async () => {
    try {
      const [recData, forecastData] = await Promise.all([
        weatherService.getTodayRecommendation(),
        weatherService.getForecast(),
      ]);

      setRecommendation(recData);
      setForecast(forecastData);
    } catch (error) {
      console.error('Error loading recommendations:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex justify-center py-12">
          <LoadingSpinner size="lg" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Weather & Recommendations</h1>

        {recommendation && (
          <div className="grid lg:grid-cols-3 gap-6 mb-8">
            <div className="lg:col-span-2">
              <WeatherWidget weather={recommendation.weather} location={user?.location || undefined} />
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold mb-3">Today's Recommendation</h3>
              <p className="text-gray-600 text-sm mb-4">{recommendation.reasoning}</p>
            </div>
          </div>
        )}

        {recommendation && recommendation.suggestedItems.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Suggested Items</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {recommendation.suggestedItems.map((item) => (
                <div key={item.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                  <div className="aspect-square bg-gray-200">
                    {item.imageUrl ? (
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400">
                        No Image
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold">{item.name}</h3>
                    <p className="text-sm text-gray-600 capitalize">{item.category}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {forecast.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">5-Day Forecast</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {forecast.map((day) => (
                <div key={day.date} className="bg-white rounded-lg shadow-md p-4 text-center">
                  <p className="font-semibold text-gray-900 mb-2">
                    {new Date(day.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                  </p>
                  <p className="text-2xl font-bold text-primary-600 mb-2">
                    {day.temperature.max}°C
                  </p>
                  <p className="text-sm text-gray-600">{day.temperature.min}°C</p>
                  <p className="text-xs text-gray-500 mt-2 capitalize">{day.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
