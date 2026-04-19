import React from 'react';
import { PencilLine, Trash2 } from 'lucide-react';
import type { Transaction } from '@/types';
import { formatUZS } from '@/utils/formatCurrency';
import { formatDateShort } from '@/utils/formatDate';
import { TypeBadge, CategoryPill, SourceBadge } from './Badges';
import EmptyState from './EmptyState';

interface TransactionTableProps {
    transactions: Transaction[];
    onEdit: (t: Transaction) => void;
    onDelete: (id: number) => void;
}

const TransactionTable: React.FC<TransactionTableProps> = ({ transactions, onEdit, onDelete }) => {
    if (transactions.length === 0) {
        return (
            <div className="card border-0 shadow-none bg-slate-50/50">
                <EmptyState
                    icon={Trash2} // just using a placeholder since we don't have a transaction-specific icon in EmptyState yet, though usually we might use FileDashed
                    title="Tranzaksiyalar topilmadi"
                    description="Filtrlarni sozlashni yoki yangi tranzaksiya qo'shishni sinab ko'ring."
                />
            </div>
        );
    }

    return (
        <div className="w-full overflow-x-auto">
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="border-b border-slate-200">
                        <th className="px-4 py-3 text-xs font-semibold text-slate-500 whitespace-nowrap">Sana</th>
                        <th className="px-4 py-3 text-xs font-semibold text-slate-500 whitespace-nowrap">Miqdori</th>
                        <th className="px-4 py-3 text-xs font-semibold text-slate-500 whitespace-nowrap">Turi</th>
                        <th className="px-4 py-3 text-xs font-semibold text-slate-500 whitespace-nowrap">Kategoriya</th>
                        <th className="px-4 py-3 text-xs font-semibold text-slate-500 whitespace-nowrap">Izoh</th>
                        <th className="px-4 py-3 text-xs font-semibold text-slate-500 whitespace-nowrap">Manba</th>
                        <th className="px-4 py-3 text-xs font-semibold text-slate-500 whitespace-nowrap text-right">Amallar</th>
                    </tr>
                </thead>
                <tbody className="bg-white">
                    {transactions.map((t) => (
                        <tr key={t.id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50/50 transition-colors">
                            <td className="px-4 py-3 text-sm text-slate-600 whitespace-nowrap">
                                {formatDateShort(t.date)}
                            </td>
                            <td className="px-4 py-3 text-sm font-medium text-slate-900 whitespace-nowrap tabular-nums">
                                {formatUZS(t.amount)}
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap">
                                <TypeBadge type={t.type} />
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap">
                                <CategoryPill name={t.category?.name ?? 'Noma\'lum'} type={t.type} />
                            </td>
                            <td className="px-4 py-3 text-sm text-slate-500 truncate max-w-xs">
                                {t.note || <span className="text-slate-300 italic">Izohsiz</span>}
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap">
                                <SourceBadge source={t.source} />
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap text-right">
                                <div className="flex items-center justify-end gap-2">
                                    <button
                                        onClick={() => onEdit(t)}
                                        className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                                    >
                                        <PencilLine size={16} />
                                    </button>
                                    <button
                                        onClick={() => onDelete(t.id)}
                                        className="p-1.5 text-slate-400 hover:text-expense-600 hover:bg-expense-50 rounded-lg transition-colors"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default TransactionTable;
