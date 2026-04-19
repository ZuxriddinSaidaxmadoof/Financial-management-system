import React, { useState } from 'react';
import { useTransactions, useDeleteTransaction } from '@/hooks/useTransactions';
import { useCategories } from '@/hooks/useCategories';
import FilterBar from '@/components/FilterBar';
import TransactionTable from '@/components/TransactionTable';
import TransactionFormModal from '@/components/TransactionFormModal';
import ConfirmDialog from '@/components/ConfirmDialog';
import ErrorState from '@/components/ErrorState';
import type { Transaction, TransactionFilters } from '@/types';

const TransactionsPage: React.FC = () => {
    const [filters, setFilters] = useState<TransactionFilters>({});
    const { data: transactions, isLoading, error, refetch } = useTransactions(filters);
    const { data: categories = [] } = useCategories();
    const deleteMutation = useDeleteTransaction();

    const [editingTx, setEditingTx] = useState<Transaction | null>(null);
    const [deletingId, setDeletingId] = useState<number | null>(null);

    const handleDelete = async () => {
        if (deletingId === null) return;
        try {
            await deleteMutation.mutateAsync(deletingId);
            setDeletingId(null);
        } catch (err) {
            console.error('Delete failed', err);
        }
    };

    return (
        <div className="space-y-5 animate-fade-in">
            <div className="flex flex-col sm:flex-row justify-between gap-4">
                <h1 className="text-xl font-bold text-slate-900">Tranzaksiyalar</h1>
                {/* Future: Add "New Transaction" button here if needed outside quick add */}
            </div>

            <div className="card p-5">
                <FilterBar filters={filters} onChange={setFilters} categories={categories} />
            </div>

            <div className="card overflow-hidden">
                {isLoading ? (
                    <div className="p-8 space-y-4">
                        {Array.from({ length: 5 }).map((_, i) => (
                            <div key={i} className="shimmer h-12 w-full rounded" />
                        ))}
                    </div>
                ) : error ? (
                    <ErrorState onRetry={() => refetch()} />
                ) : (
                    <TransactionTable
                        transactions={transactions ?? []}
                        onEdit={setEditingTx}
                        onDelete={setDeletingId}
                    />
                )}
            </div>

            {editingTx && (
                <TransactionFormModal
                    transaction={editingTx}
                    onClose={() => setEditingTx(null)}
                />
            )}

            <ConfirmDialog
                open={deletingId !== null}
                title="Tranzaksiyani o'chirilsinmi?"
                description="Ushbu harakatni bekor qilib bo'lmaydi."
                onConfirm={handleDelete}
                onCancel={() => setDeletingId(null)}
                loading={deleteMutation.isPending}
            />
        </div>
    );
};

export default TransactionsPage;
