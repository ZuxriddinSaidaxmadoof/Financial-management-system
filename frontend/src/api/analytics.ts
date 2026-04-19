import apiClient from './client';
import type { CashflowPoint, CategoryStat, TransactionType } from '@/types';

export const getCashflow = async (period = 'this_month'): Promise<CashflowPoint[]> => {
    const { data } = await apiClient.get<CashflowPoint[]>('/analytics/cashflow', {
        params: { period },
    });
    return data;
};

export const getCategoryAnalytics = async (
    type: TransactionType,
    period = 'this_month'
): Promise<CategoryStat[]> => {
    const { data } = await apiClient.get<CategoryStat[]>('/analytics/categories', {
        params: { type, period },
    });
    return data;
};
