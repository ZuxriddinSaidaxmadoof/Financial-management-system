import apiClient from './client';
import type { OverviewData } from '@/types';

export const getOverview = async (period = 'this_month'): Promise<OverviewData> => {
    const { data } = await apiClient.get<OverviewData>('/overview', { params: { period } });
    return data;
};
