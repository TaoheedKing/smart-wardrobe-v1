import { z } from 'zod';

// User Validators
export const registerSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  location: z.string().optional(),
});

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

// Clothing Item Validators
export const clothingItemSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  category: z.enum(['tops', 'bottoms', 'shoes', 'accessories', 'outerwear']),
  color: z.string().min(1, 'Color is required'),
  season: z.enum(['summer', 'winter', 'spring', 'fall', 'all-season']),
  weatherSuitability: z.enum(['hot', 'warm', 'cool', 'cold', 'rainy']),
  brand: z.string().optional(),
  purchaseDate: z.string().optional(),
  notes: z.string().optional(),
});

// Outfit Validators
export const outfitSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  occasion: z.enum(['casual', 'formal', 'work', 'sport', 'party']),
  season: z.enum(['summer', 'winter', 'spring', 'fall', 'all-season']),
  items: z.array(
    z.object({
      clothingItemId: z.string().uuid(),
      position: z.enum(['top', 'bottom', 'shoes', 'accessory', 'outerwear']),
    })
  ).min(1, 'At least one item is required'),
});

// User Update Validators
export const updateProfileSchema = z.object({
  firstName: z.string().min(1).optional(),
  lastName: z.string().min(1).optional(),
  location: z.string().optional(),
});

export const updateLocationSchema = z.object({
  location: z.string().min(1, 'Location is required'),
});
