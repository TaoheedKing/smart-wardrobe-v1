import apiClient from './api';
import { ClothingItem, ClothingItemInput, WardrobeStatistics, ApiResponse } from '../types';

class ClothingService {
  async getAll(filters?: Record<string, string>): Promise<ClothingItem[]> {
    const response = await apiClient.get<ApiResponse<ClothingItem[]>>('/clothing', {
      params: filters,
    });
    return response.data.data!;
  }

  async getById(id: string): Promise<ClothingItem> {
    const response = await apiClient.get<ApiResponse<ClothingItem>>(`/clothing/${id}`);
    return response.data.data!;
  }

  async create(data: ClothingItemInput): Promise<ClothingItem> {
    const response = await apiClient.post<ApiResponse<ClothingItem>>('/clothing', data);
    return response.data.data!;
  }

  async update(id: string, data: Partial<ClothingItemInput>): Promise<ClothingItem> {
    const response = await apiClient.put<ApiResponse<ClothingItem>>(`/clothing/${id}`, data);
    return response.data.data!;
  }

  async delete(id: string): Promise<void> {
    await apiClient.delete(`/clothing/${id}`);
  }

  async uploadImage(id: string, file: File): Promise<ClothingItem> {
    const formData = new FormData();
    formData.append('image', file);

    const response = await apiClient.post<ApiResponse<ClothingItem>>(
      `/clothing/${id}/upload`,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );
    return response.data.data!;
  }

  async getStatistics(): Promise<WardrobeStatistics> {
    const response = await apiClient.get<ApiResponse<WardrobeStatistics>>('/clothing/statistics');
    return response.data.data!;
  }
}

export default new ClothingService();
