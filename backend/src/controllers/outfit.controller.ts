import { Response } from 'express';
import { AuthRequest } from '../types';
import outfitService from '../services/outfit.service';

export class OutfitController {
  async createOutfit(req: AuthRequest, res: Response): Promise<void> {
    try {
      const userId = req.user!.id;
      const outfit = await outfitService.createOutfit(userId, req.body);

      res.status(201).json({
        success: true,
        data: outfit,
        message: 'Outfit created successfully',
      });
    } catch (error: any) {
      res.status(400).json({
        success: false,
        error: error.message,
      });
    }
  }

  async getOutfits(req: AuthRequest, res: Response): Promise<void> {
    try {
      const userId = req.user!.id;
      const filters = {
        occasion: req.query.occasion as string | undefined,
        season: req.query.season as string | undefined,
      };

      const outfits = await outfitService.getOutfits(userId, filters);

      res.status(200).json({
        success: true,
        data: outfits,
      });
    } catch (error: any) {
      res.status(400).json({
        success: false,
        error: error.message,
      });
    }
  }

  async getOutfitById(req: AuthRequest, res: Response): Promise<void> {
    try {
      const userId = req.user!.id;
      const { id } = req.params;
      const outfit = await outfitService.getOutfitById(id, userId);

      res.status(200).json({
        success: true,
        data: outfit,
      });
    } catch (error: any) {
      res.status(404).json({
        success: false,
        error: error.message,
      });
    }
  }

  async updateOutfit(req: AuthRequest, res: Response): Promise<void> {
    try {
      const userId = req.user!.id;
      const { id } = req.params;
      const outfit = await outfitService.updateOutfit(id, userId, req.body);

      res.status(200).json({
        success: true,
        data: outfit,
        message: 'Outfit updated successfully',
      });
    } catch (error: any) {
      res.status(400).json({
        success: false,
        error: error.message,
      });
    }
  }

  async deleteOutfit(req: AuthRequest, res: Response): Promise<void> {
    try {
      const userId = req.user!.id;
      const { id } = req.params;
      const result = await outfitService.deleteOutfit(id, userId);

      res.status(200).json({
        success: true,
        message: result.message,
      });
    } catch (error: any) {
      res.status(400).json({
        success: false,
        error: error.message,
      });
    }
  }
}

export default new OutfitController();
