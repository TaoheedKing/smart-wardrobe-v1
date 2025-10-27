import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { Navbar } from '@/components/layout/Navbar';
import { WeatherWidget } from '@/components/weather/WeatherWidget';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { Button } from '@/components/common/Button';
import weatherService from '@/services/weather.service';
import clothingService from '@/services/clothing.service';
import { WeatherData, WardrobeStatistics } from '@/types';
import { ShoppingBag, Shirt, TrendingUp } from 'lucide-react';

export function DashboardPage() {
  const { user } = useAuth();
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [stats, setStats] = useState<WardrobeStatistics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [weatherData, statsData] = await Promise.all([
        weatherService.getCurrentWeather().catch(() => null),
        clothingService.getStatistics().catch(() => null),
      ]);

      setWeather(weatherData);
      setStats(statsData);
    } catch (error) {
      console.error('Error loading dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center h-96">
          <LoadingSpinner size="lg" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {user?.firstName}!
          </h1>
          <p className="text-gray-600 mt-1">
            Here's an overview of your smart wardrobe
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {weather && (
            <div className="lg:col-span-2">
              <WeatherWidget weather={weather} location={user?.location || undefined} />
            </div>
          )}

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <Link to="/wardrobe" className="block">
                <Button variant="outline" className="w-full justify-start">
                  <ShoppingBag size={18} className="mr-2" />
                  Browse Wardrobe
                </Button>
              </Link>
              <Link to="/outfits" className="block">
                <Button variant="outline" className="w-full justify-start">
                  <Shirt size={18} className="mr-2" />
                  Create Outfit
                </Button>
              </Link>
              <Link to="/recommendations" className="block">
                <Button variant="outline" className="w-full justify-start">
                  <TrendingUp size={18} className="mr-2" />
                  Get Recommendations
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {stats && (
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-sm font-medium text-gray-600 mb-2">Total Items</h3>
              <p className="text-3xl font-bold text-primary-600">{stats.totalItems}</p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-sm font-medium text-gray-600 mb-2">Categories</h3>
              <div className="space-y-2 mt-4">
                {stats.byCategory.slice(0, 3).map((cat) => (
                  <div key={cat.category} className="flex justify-between text-sm">
                    <span className="capitalize">{cat.category}</span>
                    <span className="font-semibold">{cat.count}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-sm font-medium text-gray-600 mb-2">By Season</h3>
              <div className="space-y-2 mt-4">
                {stats.bySeason.slice(0, 3).map((season) => (
                  <div key={season.season} className="flex justify-between text-sm">
                    <span className="capitalize">{season.season}</span>
                    <span className="font-semibold">{season.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
