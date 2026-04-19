import React from 'react';
import { Search } from 'lucide-react';
import type { Category, TransactionFilters, TransactionType } from '@/types';

interface FilterBarProps {
    filters: TransactionFilters;
    onChange: (filters: TransactionFilters) => void;
    categories?: Category[];
}

const FilterBar: React.FC<FilterBarProps> = ({ filters, onChange, categories = [] }) => {
    const handleChange = (key: keyof TransactionFilters, value: any) => {
        onChange({ ...filters, [key]: value });
    };

    return (
        <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 relative">
                <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                    <Search size={14} className="text-slate-400" />
                </div>
                <input
                    type="text"
                    placeholder="Izoh bo'yicha qidirish..."
                    value={filters.search || ''}
                    onChange={(e) => handleChange('search', e.target.value)}
                    className="input pl-9"
                />
            </div>

            <div className="flex gap-3">
                <select
                    value={filters.type || ''}
                    onChange={(e) => handleChange('type', e.target.value || undefined)}
                    className="input w-32"
                >
                    <option value="">Barcha turlar</option>
                    <option value="income">Daromad</option>
                    <option value="expense">Xarajat</option>
                </select>

                <select
                    value={filters.categoryId || ''}
                    onChange={(e) => handleChange('categoryId', e.target.value ? parseInt(e.target.value, 10) : undefined)}
                    className="input w-40"
                >
                    <option value="">Barcha kategoriyalar</option>
                    {categories
                        .filter((c) => (filters.type ? c.type === filters.type : true))
                        .map((c) => (
                            <option key={c.id} value={c.id}>
                                {c.name}
                            </option>
                        ))}
                </select>
            </div>
        </div>
    );
};

export default FilterBar;
