import axios from 'axios';
import NodeCache from 'node-cache';
import { WeatherData, WeatherForecast } from '../types';

const cache = new NodeCache({ stdTTL: 1800 }); // Cache for 30 minutes

export class WeatherService {
  private apiKey: string;
  private baseUrl = 'https://api.openweathermap.org/data/2.5';

  constructor() {
    this.apiKey = process.env.OPENWEATHERMAP_API_KEY || '';
    if (!this.apiKey) {
      console.warn('OpenWeatherMap API key not configured');
    }
  }

  async getCurrentWeather(location: string): Promise<WeatherData> {
    // Check cache first
    const cacheKey = `weather:${location}`;
    const cached = cache.get<WeatherData>(cacheKey);
    if (cached) {
      return cached;
    }

    try {
      const response = await axios.get(`${this.baseUrl}/weather`, {
        params: {
          q: location,
          appid: this.apiKey,
          units: 'metric',
        },
      });

      const data = response.data;
      const weather: WeatherData = {
        temperature: Math.round(data.main.temp),
        condition: data.weather[0].main,
        description: data.weather[0].description,
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        feelsLike: Math.round(data.main.feels_like),
        precipitation: data.rain?.['1h'] || 0,
      };

      // Cache the result
      cache.set(cacheKey, weather);

      return weather;
    } catch (error) {
      console.error('Error fetching weather:', error);
      throw new Error('Failed to fetch weather data');
    }
  }

  async getForecast(location: string): Promise<WeatherForecast[]> {
    // Check cache first
    const cacheKey = `forecast:${location}`;
    const cached = cache.get<WeatherForecast[]>(cacheKey);
    if (cached) {
      return cached;
    }

    try {
      const response = await axios.get(`${this.baseUrl}/forecast`, {
        params: {
          q: location,
          appid: this.apiKey,
          units: 'metric',
          cnt: 40, // 5 days * 8 (3-hour intervals)
        },
      });

      const data = response.data;

      // Group by day and get min/max temps
      const dailyForecasts: { [key: string]: WeatherForecast } = {};

      data.list.forEach((item: any) => {
        const date = item.dt_txt.split(' ')[0];

        if (!dailyForecasts[date]) {
          dailyForecasts[date] = {
            date,
            temperature: {
              min: item.main.temp_min,
              max: item.main.temp_max,
            },
            condition: item.weather[0].main,
            description: item.weather[0].description,
          };
        } else {
          dailyForecasts[date].temperature.min = Math.min(
            dailyForecasts[date].temperature.min,
            item.main.temp_min
          );
          dailyForecasts[date].temperature.max = Math.max(
            dailyForecasts[date].temperature.max,
            item.main.temp_max
          );
        }
      });

      // Convert to array and round temperatures
      const forecast = Object.values(dailyForecasts).map((day) => ({
        ...day,
        temperature: {
          min: Math.round(day.temperature.min),
          max: Math.round(day.temperature.max),
        },
      }));

      // Cache the result
      cache.set(cacheKey, forecast);

      return forecast;
    } catch (error) {
      console.error('Error fetching forecast:', error);
      throw new Error('Failed to fetch weather forecast');
    }
  }
}

export default new WeatherService();
