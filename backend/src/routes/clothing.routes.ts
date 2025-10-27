import { Router } from 'express';
import clothingController from '../controllers/clothing.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validate } from '../middleware/validate.middleware';
import { upload } from '../middleware/upload.middleware';
import { clothingItemSchema } from '../utils/validators';

const router = Router();

// All routes are protected
router.use(authenticate);

router.get('/', clothingController.getItems);
router.post('/', validate(clothingItemSchema), clothingController.createItem);
router.get('/statistics', clothingController.getStatistics);
router.get('/:id', clothingController.getItemById);
router.put('/:id', validate(clothingItemSchema), clothingController.updateItem);
router.delete('/:id', clothingController.deleteItem);
router.post('/:id/upload', upload.single('image'), clothingController.uploadImage);

export default router;
