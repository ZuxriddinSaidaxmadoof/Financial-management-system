import apiClient from './client';
import type { Category, CreateCategoryDto, UpdateCategoryDto, TransactionType } from '@/types';

export const getCategories = async (type?: TransactionType): Promise<Category[]> => {
    const { data } = await apiClient.get<Category[]>('/categories', {
        params: type ? { type } : undefined,
    });
    return data;
};

export const createCategory = async (dto: CreateCategoryDto): Promise<Category> => {
    const { data } = await apiClient.post<Category>('/categories', dto);
    return data;
};

export const updateCategory = async (id: number, dto: UpdateCategoryDto): Promise<Category> => {
    const { data } = await apiClient.patch<Category>(`/categories/${id}`, dto);
    return data;
};

export const deleteCategory = async (id: number): Promise<void> => {
    await apiClient.delete(`/categories/${id}`);
};
