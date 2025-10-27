import { Router } from 'express';
import weatherController from '../controllers/weather.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

// All routes are protected
router.use(authenticate);

router.get('/current', weatherController.getCurrentWeather);
router.get('/forecast', weatherController.getForecast);
router.get('/recommendations/today', weatherController.getTodayRecommendation);
router.get('/recommendations/week', weatherController.getWeeklyRecommendations);

export default router;
