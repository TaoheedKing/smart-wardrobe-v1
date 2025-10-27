import { Cloud, Droplets, Wind, Thermometer } from 'lucide-react';
import { WeatherData } from '@/types';

interface WeatherWidgetProps {
  weather: WeatherData;
  location?: string;
}

export function WeatherWidget({ weather, location }: WeatherWidgetProps) {
  return (
    <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-lg shadow-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold">Current Weather</h3>
          {location && <p className="text-blue-100 text-sm">{location}</p>}
        </div>
        <Cloud size={48} className="opacity-80" />
      </div>

      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="text-5xl font-bold">{weather.temperature}°C</div>
          <div className="text-blue-100 capitalize mt-1">{weather.description}</div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 text-sm">
        <div className="flex items-center">
          <Thermometer size={16} className="mr-2 opacity-80" />
          <div>
            <div className="text-blue-100 text-xs">Feels Like</div>
            <div className="font-semibold">{weather.feelsLike}°C</div>
          </div>
        </div>

        <div className="flex items-center">
          <Droplets size={16} className="mr-2 opacity-80" />
          <div>
            <div className="text-blue-100 text-xs">Humidity</div>
            <div className="font-semibold">{weather.humidity}%</div>
          </div>
        </div>

        <div className="flex items-center">
          <Wind size={16} className="mr-2 opacity-80" />
          <div>
            <div className="text-blue-100 text-xs">Wind</div>
            <div className="font-semibold">{weather.windSpeed} m/s</div>
          </div>
        </div>
      </div>
    </div>
  );
}
