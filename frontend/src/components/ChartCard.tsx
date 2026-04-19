import React from 'react';

interface ChartCardProps {
    title: string;
    subtitle?: string;
    children: React.ReactNode;
    loading?: boolean;
    empty?: boolean;
    emptyMessage?: string;
    className?: string;
}

const ChartCard: React.FC<ChartCardProps> = ({
    title,
    subtitle,
    children,
    loading,
    empty,
    emptyMessage = 'Ushbu davr uchun ma\'lumotlar mavjud emas',
    className = '',
}) => {
    return (
        <div className={`card p-5 ${className}`}>
            <div className="mb-4">
                <h3 className="text-sm font-semibold text-slate-800">{title}</h3>
                {subtitle && <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>}
            </div>
            {loading ? (
                <div className="space-y-2">
                    <div className="shimmer h-48 rounded-lg" />
                </div>
            ) : empty ? (
                <div className="h-48 flex items-center justify-center">
                    <p className="text-xs text-slate-400">{emptyMessage}</p>
                </div>
            ) : (
                children
            )}
        </div>
    );
};

export default ChartCard;
