import { Router } from 'express';
import authRoutes from './auth.routes';
import clothingRoutes from './clothing.routes';
import outfitRoutes from './outfit.routes';
import weatherRoutes from './weather.routes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/clothing', clothingRoutes);
router.use('/outfits', outfitRoutes);
router.use('/weather', weatherRoutes);

// Health check endpoint
router.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Smart Wardrobe API is running',
    timestamp: new Date().toISOString(),
  });
});

export default router;
