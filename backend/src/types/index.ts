import { Request } from 'express';

// Extend Express Request with user
export interface AuthRequest extends Request {
  user?: {
    id: string;
    email: string;
  };
}

// User Types
export interface UserPayload {
  id: string;
  email: string;
}

export interface RegisterInput {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  location?: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

// Clothing Item Types
export type ClothingCategory = 'tops' | 'bottoms' | 'shoes' | 'accessories' | 'outerwear';
export type Season = 'summer' | 'winter' | 'spring' | 'fall' | 'all-season';
export type WeatherSuitability = 'hot' | 'warm' | 'cool' | 'cold' | 'rainy';

export interface ClothingItemInput {
  name: string;
  category: ClothingCategory;
  color: string;
  season: Season;
  weatherSuitability: WeatherSuitability;
  brand?: string;
  purchaseDate?: Date;
  notes?: string;
}

export interface ClothingItemFilter {
  category?: ClothingCategory;
  season?: Season;
  weatherSuitability?: WeatherSuitability;
  color?: string;
}

// Outfit Types
export type Occasion = 'casual' | 'formal' | 'work' | 'sport' | 'party';
export type OutfitPosition = 'top' | 'bottom' | 'shoes' | 'accessory' | 'outerwear';

export interface OutfitInput {
  name: string;
  occasion: Occasion;
  season: Season;
  items: {
    clothingItemId: string;
    position: OutfitPosition;
  }[];
}

// Weather Types
export interface WeatherData {
  temperature: number;
  condition: string;
  description: string;
  humidity: number;
  windSpeed: number;
  feelsLike: number;
  precipitation?: number;
}

export interface WeatherForecast {
  date: string;
  temperature: {
    min: number;
    max: number;
  };
  condition: string;
  description: string;
}

// Recommendation Types
export interface RecommendationResult {
  date: Date;
  weather: WeatherData;
  suggestedItems: any[];
  recommendedOutfit?: any;
  reasoning: string;
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
