import React, { useState, useEffect } from 'react';
import { X, Loader2 } from 'lucide-react';
import { useUpdateTransaction } from '@/hooks/useTransactions';
import { useCategories } from '@/hooks/useCategories';
import type { Transaction, TransactionType } from '@/types';
import { toInputDate } from '@/utils/formatDate';

interface TransactionFormModalProps {
    transaction: Transaction;
    onClose: () => void;
}

const TransactionFormModal: React.FC<TransactionFormModalProps> = ({ transaction, onClose }) => {
    const { data: categories = [] } = useCategories();
    const updateMutation = useUpdateTransaction();

    const [type, setType] = useState<TransactionType>(transaction.type);
    const [amount, setAmount] = useState(String(transaction.amount));
    const [categoryId, setCategoryId] = useState(String(transaction.categoryId));
    const [date, setDate] = useState(toInputDate(transaction.date));
    const [note, setNote] = useState(transaction.note ?? '');
    const [error, setError] = useState('');

    const filteredCategories = categories.filter((c) => c.type === type);

    useEffect(() => {
        const current = categories.find((c) => c.id === parseInt(categoryId));
        if (current && current.type !== type) {
            setCategoryId('');
        }
    }, [type]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        try {
            await updateMutation.mutateAsync({
                id: transaction.id,
                dto: {
                    amount: parseFloat(amount),
                    type,
                    date,
                    note: note || undefined,
                    categoryId: parseInt(categoryId, 10),
                },
            });
            onClose();
        } catch (err: any) {
            setError(err.message || 'Failed to update transaction');
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/40" onClick={onClose} />
            <div className="relative bg-white rounded-2xl shadow-xl max-w-md w-full p-6 animate-slide-in">
                <div className="flex items-center justify-between mb-5">
                    <h2 className="text-sm font-semibold text-slate-800">Tranzaksiyani tahrirlash</h2>
                    <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:bg-slate-100 transition-colors">
                        <X size={16} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Type */}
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

                    <div>
                        <label className="label">Miqdori (so'm)</label>
                        <input
                            type="number"
                            min="1"
                            step="100"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            className="input"
                            required
                        />
                    </div>

                    <div>
                        <label className="label">Kategoriya</label>
                        <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)} className="input" required>
                            <option value="">Kategoriyani tanlang</option>
                            {filteredCategories.map((c) => (
                                <option key={c.id} value={c.id}>{c.name}</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="label">Sana</label>
                        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="input" />
                    </div>

                    <div>
                        <label className="label">Izoh (ixtiyoriy)</label>
                        <input
                            type="text"
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                            placeholder="Ixtiyoriy izoh"
                            className="input"
                        />
                    </div>

                    {error && (
                        <p className="text-xs text-expense-600 bg-expense-50 px-3 py-2 rounded-lg">{error}</p>
                    )}

                    <div className="flex gap-2 pt-1">
                        <button type="button" onClick={onClose} className="btn-secondary flex-1 justify-center">
                            Bekor qilish
                        </button>
                        <button type="submit" disabled={updateMutation.isPending} className="btn-primary flex-1 justify-center">
                            {updateMutation.isPending ? <Loader2 size={13} className="animate-spin" /> : null}
                            {updateMutation.isPending ? 'Saqlanmoqda...' : 'O\'zgarishlarni saqlash'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default TransactionFormModal;
