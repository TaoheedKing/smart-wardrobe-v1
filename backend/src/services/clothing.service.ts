import prisma from '../config/database';
import { ClothingItemInput, ClothingItemFilter } from '../types';
import uploadService from './upload.service';

export class ClothingService {
  async createItem(userId: string, data: ClothingItemInput) {
    const item = await prisma.clothingItem.create({
      data: {
        ...data,
        userId,
        purchaseDate: data.purchaseDate ? new Date(data.purchaseDate) : null,
      },
    });

    return item;
  }

  async getItems(userId: string, filters?: ClothingItemFilter) {
    const where: any = { userId };

    if (filters) {
      if (filters.category) where.category = filters.category;
      if (filters.season) where.season = filters.season;
      if (filters.weatherSuitability) where.weatherSuitability = filters.weatherSuitability;
      if (filters.color) where.color = { contains: filters.color, mode: 'insensitive' };
    }

    const items = await prisma.clothingItem.findMany({
      where,
      orderBy: {
        createdAt: 'desc',
      },
    });

    return items;
  }

  async getItemById(id: string, userId: string) {
    const item = await prisma.clothingItem.findFirst({
      where: {
        id,
        userId,
      },
    });

    if (!item) {
      throw new Error('Clothing item not found');
    }

    return item;
  }

  async updateItem(id: string, userId: string, data: Partial<ClothingItemInput>) {
    // Verify ownership
    await this.getItemById(id, userId);

    const item = await prisma.clothingItem.update({
      where: { id },
      data: {
        ...data,
        purchaseDate: data.purchaseDate ? new Date(data.purchaseDate) : undefined,
      },
    });

    return item;
  }

  async deleteItem(id: string, userId: string) {
    // Verify ownership
    const item = await this.getItemById(id, userId);

    // Delete image from cloud storage if exists
    if (item.imageUrl) {
      await uploadService.deleteImage(item.imageUrl);
    }

    await prisma.clothingItem.delete({
      where: { id },
    });

    return { message: 'Item deleted successfully' };
  }

  async uploadImage(id: string, userId: string, file: Express.Multer.File) {
    // Verify ownership
    const item = await this.getItemById(id, userId);

    // Delete old image if exists
    if (item.imageUrl) {
      await uploadService.deleteImage(item.imageUrl);
    }

    // Upload new image
    const imageUrl = await uploadService.uploadImage(file);

    // Update item with new image URL
    const updatedItem = await prisma.clothingItem.update({
      where: { id },
      data: { imageUrl },
    });

    return updatedItem;
  }

  async getStatistics(userId: string) {
    const totalItems = await prisma.clothingItem.count({
      where: { userId },
    });

    const itemsByCategory = await prisma.clothingItem.groupBy({
      by: ['category'],
      where: { userId },
      _count: true,
    });

    const itemsBySeason = await prisma.clothingItem.groupBy({
      by: ['season'],
      where: { userId },
      _count: true,
    });

    return {
      totalItems,
      byCategory: itemsByCategory.map((item) => ({
        category: item.category,
        count: item._count,
      })),
      bySeason: itemsBySeason.map((item) => ({
        season: item.season,
        count: item._count,
      })),
    };
  }
}

export default new ClothingService();
