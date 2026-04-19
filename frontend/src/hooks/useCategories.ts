import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
    getCategories,
    createCategory,
    updateCategory,
    deleteCategory,
} from '@/api/categories';
import type { CreateCategoryDto, UpdateCategoryDto, TransactionType } from '@/types';

export function useCategories(type?: TransactionType) {
    return useQuery({
        queryKey: ['categories', type],
        queryFn: () => getCategories(type),
        staleTime: 60_000,
    });
}

export function useCreateCategory() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (dto: CreateCategoryDto) => createCategory(dto),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ['categories'] });
        },
    });
}

export function useUpdateCategory() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: ({ id, dto }: { id: number; dto: UpdateCategoryDto }) =>
            updateCategory(id, dto),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ['categories'] });
        },
    });
}

export function useDeleteCategory() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (id: number) => deleteCategory(id),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ['categories'] });
            qc.invalidateQueries({ queryKey: ['transactions'] });
        },
    });
}
