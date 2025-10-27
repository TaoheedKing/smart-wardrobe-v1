import { Router } from 'express';
import outfitController from '../controllers/outfit.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validate } from '../middleware/validate.middleware';
import { outfitSchema } from '../utils/validators';

const router = Router();

// All routes are protected
router.use(authenticate);

router.get('/', outfitController.getOutfits);
router.post('/', validate(outfitSchema), outfitController.createOutfit);
router.get('/:id', outfitController.getOutfitById);
router.put('/:id', outfitController.updateOutfit);
router.delete('/:id', outfitController.deleteOutfit);

export default router;
