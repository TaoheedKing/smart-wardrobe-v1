import { Response } from 'express';
import { AuthRequest } from '../types';
import clothingService from '../services/clothing.service';

export class ClothingController {
  async createItem(req: AuthRequest, res: Response): Promise<void> {
    try {
      const userId = req.user!.id;
      const item = await clothingService.createItem(userId, req.body);

      res.status(201).json({
        success: true,
        data: item,
        message: 'Clothing item created successfully',
      });
    } catch (error: any) {
      res.status(400).json({
        success: false,
        error: error.message,
      });
    }
  }

  async getItems(req: AuthRequest, res: Response): Promise<void> {
    try {
      const userId = req.user!.id;
      const filters = {
        category: req.query.category as string | undefined,
        season: req.query.season as string | undefined,
        weatherSuitability: req.query.weatherSuitability as string | undefined,
        color: req.query.color as string | undefined,
      };

      const items = await clothingService.getItems(userId, filters);

      res.status(200).json({
        success: true,
        data: items,
      });
    } catch (error: any) {
      res.status(400).json({
        success: false,
        error: error.message,
      });
    }
  }

  async getItemById(req: AuthRequest, res: Response): Promise<void> {
    try {
      const userId = req.user!.id;
      const { id } = req.params;
      const item = await clothingService.getItemById(id, userId);

      res.status(200).json({
        success: true,
        data: item,
      });
    } catch (error: any) {
      res.status(404).json({
        success: false,
        error: error.message,
      });
    }
  }

  async updateItem(req: AuthRequest, res: Response): Promise<void> {
    try {
      const userId = req.user!.id;
      const { id } = req.params;
      const item = await clothingService.updateItem(id, userId, req.body);

      res.status(200).json({
        success: true,
        data: item,
        message: 'Clothing item updated successfully',
      });
    } catch (error: any) {
      res.status(400).json({
        success: false,
        error: error.message,
      });
    }
  }

  async deleteItem(req: AuthRequest, res: Response): Promise<void> {
    try {
      const userId = req.user!.id;
      const { id } = req.params;
      const result = await clothingService.deleteItem(id, userId);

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

  async uploadImage(req: AuthRequest, res: Response): Promise<void> {
    try {
      const userId = req.user!.id;
      const { id } = req.params;

      if (!req.file) {
        res.status(400).json({
          success: false,
          error: 'No file uploaded',
        });
        return;
      }

      const item = await clothingService.uploadImage(id, userId, req.file);

      res.status(200).json({
        success: true,
        data: item,
        message: 'Image uploaded successfully',
      });
    } catch (error: any) {
      res.status(400).json({
        success: false,
        error: error.message,
      });
    }
  }

  async getStatistics(req: AuthRequest, res: Response): Promise<void> {
    try {
      const userId = req.user!.id;
      const stats = await clothingService.getStatistics(userId);

      res.status(200).json({
        success: true,
        data: stats,
      });
    } catch (error: any) {
      res.status(400).json({
        success: false,
        error: error.message,
      });
    }
  }
}

export default new ClothingController();
