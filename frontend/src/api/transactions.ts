import apiClient from './client';
import type {
    Transaction,
    CreateTransactionDto,
    UpdateTransactionDto,
    TransactionFilters,
} from '@/types';

export const getTransactions = async (filters?: TransactionFilters): Promise<Transaction[]> => {
    const { data } = await apiClient.get<Transaction[]>('/transactions', { params: filters });
    return data;
};

export const getTransaction = async (id: number): Promise<Transaction> => {
    const { data } = await apiClient.get<Transaction>(`/transactions/${id}`);
    return data;
};

export const createTransaction = async (dto: CreateTransactionDto): Promise<Transaction> => {
    const { data } = await apiClient.post<Transaction>('/transactions', dto);
    return data;
};

export const updateTransaction = async (
    id: number,
    dto: UpdateTransactionDto
): Promise<Transaction> => {
    const { data } = await apiClient.patch<Transaction>(`/transactions/${id}`, dto);
    return data;
};

export const deleteTransaction = async (id: number): Promise<void> => {
    await apiClient.delete(`/transactions/${id}`);
};
