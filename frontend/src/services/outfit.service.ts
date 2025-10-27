import apiClient from './api';
import { Outfit, OutfitInput, ApiResponse } from '../types';

class OutfitService {
  async getAll(filters?: { occasion?: string; season?: string }): Promise<Outfit[]> {
    const response = await apiClient.get<ApiResponse<Outfit[]>>('/outfits', {
      params: filters,
    });
    return response.data.data!;
  }

  async getById(id: string): Promise<Outfit> {
    const response = await apiClient.get<ApiResponse<Outfit>>(`/outfits/${id}`);
    return response.data.data!;
  }

  async create(data: OutfitInput): Promise<Outfit> {
    const response = await apiClient.post<ApiResponse<Outfit>>('/outfits', data);
    return response.data.data!;
  }

  async update(id: string, data: Partial<OutfitInput>): Promise<Outfit> {
    const response = await apiClient.put<ApiResponse<Outfit>>(`/outfits/${id}`, data);
    return response.data.data!;
  }

  async delete(id: string): Promise<void> {
    await apiClient.delete(`/outfits/${id}`);
  }
}

export default new OutfitService();
