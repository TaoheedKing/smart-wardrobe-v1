import apiClient from './api';
import { WeatherData, WeatherForecast, Recommendation, ApiResponse } from '../types';

class WeatherService {
  async getCurrentWeather(): Promise<WeatherData> {
    const response = await apiClient.get<ApiResponse<WeatherData>>('/weather/current');
    return response.data.data!;
  }

  async getForecast(): Promise<WeatherForecast[]> {
    const response = await apiClient.get<ApiResponse<WeatherForecast[]>>('/weather/forecast');
    return response.data.data!;
  }

  async getTodayRecommendation(): Promise<Recommendation> {
    const response = await apiClient.get<ApiResponse<Recommendation>>('/weather/recommendations/today');
    return response.data.data!;
  }

  async getWeeklyRecommendations(): Promise<any[]> {
    const response = await apiClient.get<ApiResponse<any[]>>('/weather/recommendations/week');
    return response.data.data!;
  }
}

export default new WeatherService();
