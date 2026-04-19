import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { formatUZS } from '@/utils/formatCurrency';

interface StatCardProps {
    label: string;
    value: number;
    previousValue?: number;
    variant?: 'income' | 'expense' | 'net';
    loading?: boolean;
}

const VARIANT_STYLES = {
    income: {
        valueColor: 'text-income-600',
        iconBg: 'bg-income-50',
        iconColor: 'text-income-600',
    },
    expense: {
        valueColor: 'text-expense-600',
        iconBg: 'bg-expense-50',
        iconColor: 'text-expense-600',
    },
    net: {
        valueColor: 'text-slate-900',
        iconBg: 'bg-slate-100',
        iconColor: 'text-slate-600',
    },
};

const StatCard: React.FC<StatCardProps> = ({
    label,
    value,
    previousValue,
    variant = 'net',
    loading,
}) => {
    if (loading) {
        return (
            <div className="card p-5">
                <div className="shimmer h-4 w-24 rounded mb-4" />
                <div className="shimmer h-8 w-36 rounded mb-3" />
                <div className="shimmer h-3 w-20 rounded" />
            </div>
        );
    }

    const styles = VARIANT_STYLES[variant];

    let changePercent: number | null = null;
    if (previousValue !== undefined && previousValue !== 0) {
        changePercent = ((value - previousValue) / previousValue) * 100;
    }

    const isPositive = changePercent !== null && changePercent > 0;
    const isNegative = changePercent !== null && changePercent < 0;

    return (
        <div className="card-hover p-5 animate-fade-in">
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-3">{label}</p>
            <p className={`text-2xl font-bold ${styles.valueColor} tabular-nums mb-3`}>
                {formatUZS(value)}
            </p>
            {changePercent !== null ? (
                <div className="flex items-center gap-1.5">
                    {isPositive && <TrendingUp size={13} className="text-income-500" />}
                    {isNegative && <TrendingDown size={13} className="text-expense-500" />}
                    {!isPositive && !isNegative && <Minus size={13} className="text-slate-400" />}
                    <span
                        className={`text-xs font-medium ${isPositive ? 'text-income-600' : isNegative ? 'text-expense-600' : 'text-slate-400'
                            }`}
                    >
                        {isPositive ? '+' : ''}{changePercent.toFixed(1)}% vs last period
                    </span>
                </div>
            ) : (
                <p className="text-xs text-slate-400">No previous data</p>
            )}
        </div>
    );
};

export default StatCard;
