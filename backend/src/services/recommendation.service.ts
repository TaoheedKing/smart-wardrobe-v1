import prisma from '../config/database';
import weatherService from './weather.service';
import { WeatherData, RecommendationResult, WeatherSuitability } from '../types';

export class RecommendationService {
  private getWeatherSuitability(temperature: number, condition: string): WeatherSuitability[] {
    const suitabilities: WeatherSuitability[] = [];

    // Temperature-based suitability
    if (temperature > 25) {
      suitabilities.push('hot');
    } else if (temperature > 15) {
      suitabilities.push('warm');
    } else if (temperature > 5) {
      suitabilities.push('cool');
    } else {
      suitabilities.push('cold');
    }

    // Condition-based suitability
    if (condition.toLowerCase().includes('rain') || condition.toLowerCase().includes('drizzle')) {
      suitabilities.push('rainy');
    }

    return suitabilities;
  }

  private getReasoning(weather: WeatherData): string {
    let reasoning = `Based on the current weather (${weather.temperature}°C, ${weather.description}), `;

    if (weather.temperature > 25) {
      reasoning += 'I recommend light, breathable clothing to stay cool. ';
    } else if (weather.temperature > 15) {
      reasoning += 'I recommend comfortable, moderate layers. ';
    } else if (weather.temperature > 5) {
      reasoning += 'I recommend warm layers to stay comfortable. ';
    } else {
      reasoning += 'I recommend heavy, warm clothing to protect against the cold. ';
    }

    if (weather.condition.toLowerCase().includes('rain')) {
      reasoning += 'Don\'t forget a raincoat or umbrella! ';
    }

    if (weather.windSpeed > 10) {
      reasoning += 'It\'s quite windy, so consider a windbreaker. ';
    }

    return reasoning;
  }

  async getTodayRecommendation(userId: string): Promise<RecommendationResult> {
    // Get user location
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { location: true },
    });

    if (!user || !user.location) {
      throw new Error('User location not set');
    }

    // Get current weather
    const weather = await weatherService.getCurrentWeather(user.location);

    // Determine suitable weather conditions
    const suitabilities = this.getWeatherSuitability(weather.temperature, weather.condition);

    // Find suitable clothing items from user's wardrobe
    const clothingItems = await prisma.clothingItem.findMany({
      where: {
        userId,
        weatherSuitability: {
          in: suitabilities,
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    // Build outfit: select one item from each category
    const suggestedItems = [];
    const categories = ['tops', 'bottoms', 'shoes', 'outerwear', 'accessories'];

    for (const category of categories) {
      const item = clothingItems.find((item) => item.category === category);
      if (item) {
        suggestedItems.push(item);
      }
    }

    // Try to find a matching saved outfit
    let recommendedOutfit = null;
    if (suggestedItems.length > 0) {
      const outfits = await prisma.outfit.findMany({
        where: {
          userId,
        },
        include: {
          items: {
            include: {
              clothingItem: true,
            },
          },
        },
      });

      // Find outfit that matches current weather
      recommendedOutfit = outfits.find((outfit) => {
        const outfitTemp = this.getSeasonTemperatureRange(outfit.season);
        return weather.temperature >= outfitTemp.min && weather.temperature <= outfitTemp.max;
      });
    }

    // Generate reasoning
    const reasoning = this.getReasoning(weather);

    // Save recommendation to database
    await prisma.weatherRecommendation.create({
      data: {
        userId,
        date: new Date(),
        temperature: weather.temperature,
        weatherCondition: weather.condition,
        recommendedOutfitId: recommendedOutfit?.id,
        suggestedItems: suggestedItems.map((item) => item.id),
      },
    });

    return {
      date: new Date(),
      weather,
      suggestedItems,
      recommendedOutfit,
      reasoning,
    };
  }

  async getWeeklyRecommendations(userId: string): Promise<any[]> {
    // Get user location
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { location: true },
    });

    if (!user || !user.location) {
      throw new Error('User location not set');
    }

    // Get forecast
    const forecast = await weatherService.getForecast(user.location);

    // Generate recommendations for each day
    const recommendations = forecast.map((day) => {
      const avgTemp = (day.temperature.min + day.temperature.max) / 2;
      const suitabilities = this.getWeatherSuitability(avgTemp, day.condition);

      return {
        date: day.date,
        temperature: day.temperature,
        condition: day.condition,
        description: day.description,
        recommendedWeatherSuitability: suitabilities,
      };
    });

    return recommendations;
  }

  private getSeasonTemperatureRange(season: string): { min: number; max: number } {
    switch (season) {
      case 'summer':
        return { min: 25, max: 50 };
      case 'spring':
      case 'fall':
        return { min: 10, max: 25 };
      case 'winter':
        return { min: -20, max: 10 };
      default:
        return { min: -20, max: 50 };
    }
  }
}

export default new RecommendationService();
