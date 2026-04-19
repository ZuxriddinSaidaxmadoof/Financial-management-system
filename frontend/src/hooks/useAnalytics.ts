import { useQuery } from '@tanstack/react-query';
import { getCashflow, getCategoryAnalytics } from '@/api/analytics';
import type { Period, TransactionType } from '@/types';

export function useCashflow(period: Period = 'this_month') {
    return useQuery({
        queryKey: ['analytics', 'cashflow', period],
        queryFn: () => getCashflow(period),
        staleTime: 30_000,
    });
}

export function useCategoryAnalytics(type: TransactionType, period: Period = 'this_month') {
    return useQuery({
        queryKey: ['analytics', 'categories', type, period],
        queryFn: () => getCategoryAnalytics(type, period),
        staleTime: 30_000,
    });
}
