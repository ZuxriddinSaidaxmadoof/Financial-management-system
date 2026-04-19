import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
    getTransactions,
    createTransaction,
    updateTransaction,
    deleteTransaction,
} from '@/api/transactions';
import type { TransactionFilters, CreateTransactionDto, UpdateTransactionDto } from '@/types';

export function useTransactions(filters?: TransactionFilters) {
    return useQuery({
        queryKey: ['transactions', filters],
        queryFn: () => getTransactions(filters),
        staleTime: 15_000,
    });
}

export function useCreateTransaction() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (dto: CreateTransactionDto) => createTransaction(dto),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ['transactions'] });
            qc.invalidateQueries({ queryKey: ['overview'] });
            qc.invalidateQueries({ queryKey: ['analytics'] });
        },
    });
}

export function useUpdateTransaction() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: ({ id, dto }: { id: number; dto: UpdateTransactionDto }) =>
            updateTransaction(id, dto),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ['transactions'] });
            qc.invalidateQueries({ queryKey: ['overview'] });
            qc.invalidateQueries({ queryKey: ['analytics'] });
        },
    });
}

export function useDeleteTransaction() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (id: number) => deleteTransaction(id),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ['transactions'] });
            qc.invalidateQueries({ queryKey: ['overview'] });
            qc.invalidateQueries({ queryKey: ['analytics'] });
        },
    });
}
