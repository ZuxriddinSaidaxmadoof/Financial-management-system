import { useQuery } from '@tanstack/react-query';
import { getOverview } from '@/api/overview';
import type { Period } from '@/types';

export function useOverview(period: Period = 'this_month') {
    return useQuery({
        queryKey: ['overview', period],
        queryFn: () => getOverview(period),
        staleTime: 30_000,
    });
}
