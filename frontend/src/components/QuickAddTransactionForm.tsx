import React, { useState } from 'react';
import { Plus, Loader2 } from 'lucide-react';
import { useCreateTransaction } from '@/hooks/useTransactions';
import { useCategories } from '@/hooks/useCategories';
import { todayISO } from '@/utils/formatDate';
import type { TransactionType } from '@/types';

const QuickAddTransactionForm: React.FC = () => {
    const { data: categories = [] } = useCategories();
    const createMutation = useCreateTransaction();

    const [type, setType] = useState<TransactionType>('expense');
    const [amount, setAmount] = useState('');
    const [categoryId, setCategoryId] = useState('');
    const [date, setDate] = useState(todayISO());
    const [note, setNote] = useState('');
    const [error, setError] = useState('');

    const filteredCategories = categories.filter((c) => c.type === type);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        const amountNum = parseFloat(amount);
        if (!amountNum || amountNum <= 0) {
            setError('Enter a valid amount');
            return;
        }
        if (!categoryId) {
            setError('Select a category');
            return;
        }

        try {
            await createMutation.mutateAsync({
                amount: amountNum,
                type,
                date,
                note: note || undefined,
                source: 'dashboard',
                categoryId: parseInt(categoryId, 10),
            });
            // Reset form
            setAmount('');
            setCategoryId('');
            setNote('');
            setDate(todayISO());
        } catch (err: any) {
            setError(err.message || 'Failed to create transaction');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="card p-5 space-y-4">
            <h2 className="text-sm font-semibold text-slate-800">Tezkor tranzaksiya qo'shish</h2>

            {/* Type selector */}
            <div className="flex rounded-lg border border-slate-200 overflow-hidden">
                {(['expense', 'income'] as const).map((t) => (
                    <button
                        key={t}
                        type="button"
                        onClick={() => { setType(t); setCategoryId(''); }}
                        className={`flex-1 py-2 text-xs font-medium transition-colors ${type === t
                            ? t === 'income'
                                ? 'bg-income-500 text-white'
                                : 'bg-expense-500 text-white'
                            : 'bg-white text-slate-500 hover:bg-slate-50'
                            }`}
                    >
                        {t === 'income' ? '↑ Daromad' : '↓ Xarajat'}
                    </button>
                ))}
            </div>

            {/* Amount */}
            <div>
                <label className="label">Miqdori (so'm)</label>
                <input
                    type="number"
                    min="1"
                    step="100"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="masalan: 150000"
                    className="input"
                    required
                />
            </div>

            {/* Category */}
            <div>
                <label className="label">Kategoriya</label>
                <select
                    value={categoryId}
                    onChange={(e) => setCategoryId(e.target.value)}
                    className="input"
                    required
                >
                    <option value="">Kategoriyani tanlang</option>
                    {filteredCategories.map((c) => (
                        <option key={c.id} value={c.id}>
                            {c.name}
                        </option>
                    ))}
                </select>
            </div>

            {/* Date */}
            <div>
                <label className="label">Sana</label>
                <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="input"
                />
            </div>

            {/* Note */}
            <div>
                <label className="label">Izoh (ixtiyoriy)</label>
                <input
                    type="text"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="masalan: Ofis jihozlari"
                    className="input"
                />
            </div>

            {error && (
                <p className="text-xs text-expense-600 bg-expense-50 px-3 py-2 rounded-lg">{error}</p>
            )}

            <button type="submit" disabled={createMutation.isPending} className="btn-primary w-full justify-center">
                {createMutation.isPending ? (
                    <Loader2 size={14} className="animate-spin" />
                ) : (
                    <Plus size={14} />
                )}
                {createMutation.isPending ? 'Qo\'shilmoqda...' : 'Tranzaksiya qo\'shish'}
            </button>

            {createMutation.isSuccess && (
                <p className="text-xs text-income-600 text-center animate-fade-in">✓ Tranzaksiya qo'shildi!</p>
            )}
        </form>
    );
};

export default QuickAddTransactionForm;
