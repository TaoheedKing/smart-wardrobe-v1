import { Link } from 'react-router-dom';
import { Cloud, Shirt, Image, TrendingUp } from 'lucide-react';
import { Button } from '@/components/common/Button';

export function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center text-xl font-bold text-primary-600">
              <Shirt className="mr-2" size={24} />
              Smart Wardrobe
            </div>
            <div className="flex space-x-4">
              <Link to="/login">
                <Button variant="outline">Login</Button>
              </Link>
              <Link to="/register">
                <Button>Sign Up</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Your Personal Wardrobe Assistant
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Organize your clothing, create outfits, and get weather-based recommendations
            powered by AI and real-time weather data.
          </p>
          <div className="mt-8">
            <Link to="/register">
              <Button size="lg">Get Started Free</Button>
            </Link>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="bg-primary-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <Image className="text-primary-600" size={24} />
            </div>
            <h3 className="text-lg font-semibold mb-2">Digital Wardrobe</h3>
            <p className="text-gray-600 text-sm">
              Upload and organize all your clothing items with images and detailed descriptions.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="bg-primary-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <Shirt className="text-primary-600" size={24} />
            </div>
            <h3 className="text-lg font-semibold mb-2">Outfit Builder</h3>
            <p className="text-gray-600 text-sm">
              Create and save outfit combinations for different occasions and seasons.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="bg-primary-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <Cloud className="text-primary-600" size={24} />
            </div>
            <h3 className="text-lg font-semibold mb-2">Weather Integration</h3>
            <p className="text-gray-600 text-sm">
              Get daily clothing recommendations based on real-time weather conditions.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="bg-primary-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <TrendingUp className="text-primary-600" size={24} />
            </div>
            <h3 className="text-lg font-semibold mb-2">Analytics</h3>
            <p className="text-gray-600 text-sm">
              Track your wardrobe usage and discover insights about your style preferences.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
