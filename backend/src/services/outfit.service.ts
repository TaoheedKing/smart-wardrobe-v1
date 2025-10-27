import prisma from '../config/database';
import { OutfitInput } from '../types';

export class OutfitService {
  async createOutfit(userId: string, data: OutfitInput) {
    // Verify all clothing items belong to user
    const itemIds = data.items.map((item) => item.clothingItemId);
    const items = await prisma.clothingItem.findMany({
      where: {
        id: { in: itemIds },
        userId,
      },
    });

    if (items.length !== itemIds.length) {
      throw new Error('One or more clothing items not found or do not belong to user');
    }

    // Create outfit with items
    const outfit = await prisma.outfit.create({
      data: {
        name: data.name,
        occasion: data.occasion,
        season: data.season,
        userId,
        items: {
          create: data.items.map((item) => ({
            clothingItemId: item.clothingItemId,
            position: item.position,
          })),
        },
      },
      include: {
        items: {
          include: {
            clothingItem: true,
          },
        },
      },
    });

    return outfit;
  }

  async getOutfits(userId: string, filters?: { occasion?: string; season?: string }) {
    const where: any = { userId };

    if (filters) {
      if (filters.occasion) where.occasion = filters.occasion;
      if (filters.season) where.season = filters.season;
    }

    const outfits = await prisma.outfit.findMany({
      where,
      include: {
        items: {
          include: {
            clothingItem: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return outfits;
  }

  async getOutfitById(id: string, userId: string) {
    const outfit = await prisma.outfit.findFirst({
      where: {
        id,
        userId,
      },
      include: {
        items: {
          include: {
            clothingItem: true,
          },
        },
      },
    });

    if (!outfit) {
      throw new Error('Outfit not found');
    }

    return outfit;
  }

  async updateOutfit(id: string, userId: string, data: Partial<OutfitInput>) {
    // Verify ownership
    await this.getOutfitById(id, userId);

    // If items are being updated, verify ownership of all items
    if (data.items) {
      const itemIds = data.items.map((item) => item.clothingItemId);
      const items = await prisma.clothingItem.findMany({
        where: {
          id: { in: itemIds },
          userId,
        },
      });

      if (items.length !== itemIds.length) {
        throw new Error('One or more clothing items not found or do not belong to user');
      }

      // Delete existing outfit items and create new ones
      await prisma.outfitItem.deleteMany({
        where: { outfitId: id },
      });
    }

    const outfit = await prisma.outfit.update({
      where: { id },
      data: {
        name: data.name,
        occasion: data.occasion,
        season: data.season,
        ...(data.items && {
          items: {
            create: data.items.map((item) => ({
              clothingItemId: item.clothingItemId,
              position: item.position,
            })),
          },
        }),
      },
      include: {
        items: {
          include: {
            clothingItem: true,
          },
        },
      },
    });

    return outfit;
  }

  async deleteOutfit(id: string, userId: string) {
    // Verify ownership
    await this.getOutfitById(id, userId);

    await prisma.outfit.delete({
      where: { id },
    });

    return { message: 'Outfit deleted successfully' };
  }
}

export default new OutfitService();
