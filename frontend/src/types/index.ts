// User Types
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  location: string | null;
  createdAt: string;
  updatedAt?: string;
}

export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  location?: string;
}

// Clothing Types
export type ClothingCategory = 'tops' | 'bottoms' | 'shoes' | 'accessories' | 'outerwear';
export type Season = 'summer' | 'winter' | 'spring' | 'fall' | 'all-season';
export type WeatherSuitability = 'hot' | 'warm' | 'cool' | 'cold' | 'rainy';

export interface ClothingItem {
  id: string;
  userId: string;
  name: string;
  category: ClothingCategory;
  color: string;
  season: Season;
  weatherSuitability: WeatherSuitability;
  imageUrl?: string;
  brand?: string;
  purchaseDate?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ClothingItemInput {
  name: string;
  category: ClothingCategory;
  color: string;
  season: Season;
  weatherSuitability: WeatherSuitability;
  brand?: string;
  purchaseDate?: string;
  notes?: string;
}

// Outfit Types
export type Occasion = 'casual' | 'formal' | 'work' | 'sport' | 'party';
export type OutfitPosition = 'top' | 'bottom' | 'shoes' | 'accessory' | 'outerwear';

export interface OutfitItem {
  id: string;
  outfitId: string;
  clothingItemId: string;
  position: OutfitPosition;
  clothingItem: ClothingItem;
}

export interface Outfit {
  id: string;
  userId: string;
  name: string;
  occasion: Occasion;
  season: Season;
  items: OutfitItem[];
  createdAt: string;
  updatedAt: string;
}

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

export interface Recommendation {
  date: string;
  weather: WeatherData;
  suggestedItems: ClothingItem[];
  recommendedOutfit?: Outfit;
  reasoning: string;
}

// Statistics Types
export interface WardrobeStatistics {
  totalItems: number;
  byCategory: { category: string; count: number }[];
  bySeason: { season: string; count: number }[];
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}
