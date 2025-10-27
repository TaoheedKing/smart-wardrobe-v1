import { Response } from 'express';
import { AuthRequest } from '../types';
import weatherService from '../services/weather.service';
import recommendationService from '../services/recommendation.service';
import authService from '../services/auth.service';

export class WeatherController {
  async getCurrentWeather(req: AuthRequest, res: Response): Promise<void> {
    try {
      const userId = req.user!.id;
      const user = await authService.getProfile(userId);

      if (!user.location) {
        res.status(400).json({
          success: false,
          error: 'User location not set',
        });
        return;
      }

      const weather = await weatherService.getCurrentWeather(user.location);

      res.status(200).json({
        success: true,
        data: weather,
      });
    } catch (error: any) {
      res.status(400).json({
        success: false,
        error: error.message,
      });
    }
  }

  async getForecast(req: AuthRequest, res: Response): Promise<void> {
    try {
      const userId = req.user!.id;
      const user = await authService.getProfile(userId);

      if (!user.location) {
        res.status(400).json({
          success: false,
          error: 'User location not set',
        });
        return;
      }

      const forecast = await weatherService.getForecast(user.location);

      res.status(200).json({
        success: true,
        data: forecast,
      });
    } catch (error: any) {
      res.status(400).json({
        success: false,
        error: error.message,
      });
    }
  }

  async getTodayRecommendation(req: AuthRequest, res: Response): Promise<void> {
    try {
      const userId = req.user!.id;
      const recommendation = await recommendationService.getTodayRecommendation(userId);

      res.status(200).json({
        success: true,
        data: recommendation,
      });
    } catch (error: any) {
      res.status(400).json({
        success: false,
        error: error.message,
      });
    }
  }

  async getWeeklyRecommendations(req: AuthRequest, res: Response): Promise<void> {
    try {
      const userId = req.user!.id;
      const recommendations = await recommendationService.getWeeklyRecommendations(userId);

      res.status(200).json({
        success: true,
        data: recommendations,
      });
    } catch (error: any) {
      res.status(400).json({
        success: false,
        error: error.message,
      });
    }
  }
}

export default new WeatherController();
