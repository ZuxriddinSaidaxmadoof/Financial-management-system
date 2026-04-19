import React from 'react';
import type { TransactionType, TransactionSource } from '@/types';

interface TypeBadgeProps {
    type: TransactionType;
}

export const TypeBadge: React.FC<TypeBadgeProps> = ({ type }) => (
    <span className={type === 'income' ? 'badge-income' : 'badge-expense'}>
        {type === 'income' ? 'Daromad' : 'Xarajat'}
    </span>
);

interface SourceBadgeProps {
    source: TransactionSource;
}

export const SourceBadge: React.FC<SourceBadgeProps> = ({ source }) => (
    <span
        className={`inline-flex items-center px-2 py-0.5 text-xs font-medium rounded-full border ${source === 'telegram'
            ? 'bg-blue-50 text-blue-600 border-blue-100'
            : 'bg-slate-50 text-slate-500 border-slate-200'
            }`}
    >
        {source === 'telegram' ? '🤖 Bot' : '💻 Panel'}
    </span>
);

interface CategoryPillProps {
    name: string;
    type?: TransactionType;
}

export const CategoryPill: React.FC<CategoryPillProps> = ({ name, type }) => (
    <span
        className={`inline-flex items-center px-2 py-0.5 text-xs font-medium rounded-full ${type === 'income'
            ? 'bg-income-50 text-income-700'
            : type === 'expense'
                ? 'bg-expense-50 text-expense-600'
                : 'bg-slate-100 text-slate-600'
            }`}
    >
        {name}
    </span>
);
