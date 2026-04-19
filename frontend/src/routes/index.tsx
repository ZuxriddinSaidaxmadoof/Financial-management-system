import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import AppLayout from '@/layouts/AppLayout';
import OverviewPage from '@/pages/OverviewPage';
import TransactionsPage from '@/pages/TransactionsPage';
import AnalyticsPage from '@/pages/AnalyticsPage';
import CategoriesPage from '@/pages/CategoriesPage';

// Default stale time 0 to keep data very fresh for dashboard use case,
// but we defined specific staleTime in the hooks themselves for optimization.
const queryClient = new QueryClient();

const AppRoutes: React.FC = () => {
    return (
        <QueryClientProvider client={queryClient}>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<AppLayout />}>
                        <Route index element={<OverviewPage />} />
                        <Route path="transactions" element={<TransactionsPage />} />
                        <Route path="analytics" element={<AnalyticsPage />} />
                        <Route path="categories" element={<CategoriesPage />} />
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Route>
                </Routes>
            </BrowserRouter>
        </QueryClientProvider>
    );
};

export default AppRoutes;
