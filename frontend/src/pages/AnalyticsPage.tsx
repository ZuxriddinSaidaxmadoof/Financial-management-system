import React, { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { useCashflow, useCategoryAnalytics } from '@/hooks/useAnalytics';
import ChartCard from '@/components/ChartCard';
import { formatUZS, formatUZSCompact } from '@/utils/formatCurrency';
import { formatDateShort } from '@/utils/formatDate';
import type { Period } from '@/types';
import { PERIOD_LABELS } from '@/types';

const AnalyticsPage: React.FC = () => {
    const [period, setPeriod] = useState<Period>('this_month');
    const { data: cashflow, isLoading: cashflowLoading } = useCashflow(period);
    const { data: expenseCats, isLoading: expenseLoading } = useCategoryAnalytics('expense', period);
    const { data: incomeCats, isLoading: incomeLoading } = useCategoryAnalytics('income', period);

    const formatYAxis = (value: number) => formatUZSCompact(value);
    const formatXAxis = (dateStr: string) => formatDateShort(dateStr);

    const CustomTooltip = ({ active, payload, label }: any) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-slate-900 text-white p-3 rounded-lg shadow-xl text-xs">
                    <p className="font-semibold mb-2">{formatDateShort(label)}</p>
                    {payload.map((entry: any, index: number) => (
                        <div key={index} className="flex justify-between gap-4 mb-1 border-b border-slate-700 pb-1 last:border-0 last:pb-0 last:mb-0">
                            <span style={{ color: entry.color }}>{entry.name}</span>
                            <span className="font-medium">{formatUZS(entry.value)}</span>
                        </div>
                    ))}
                </div>
            );
        }
        return null;
    };

    const PIE_COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#64748b'];

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                <h1 className="text-sm font-semibold text-slate-800">Analitika tahlili</h1>
                <select
                    value={period}
                    onChange={(e) => setPeriod(e.target.value as Period)}
                    className="input w-40 py-1.5"
                >
                    {(Object.keys(PERIOD_LABELS) as Period[]).map((p) => (
                        <option key={p} value={p}>{PERIOD_LABELS[p]}</option>
                    ))}
                </select>
            </div>

            <ChartCard
                title="Pul oqimi tendensiyasi"
                subtitle="Vaqt bo'yicha daromad va xarajatlar"
                loading={cashflowLoading}
                empty={!cashflow?.length}
            >
                <div className="h-64 mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={cashflow} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                            <defs>
                                <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                </linearGradient>
                                <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis dataKey="date" tickFormatter={formatXAxis} axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
                            <YAxis tickFormatter={formatYAxis} axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dx={-10} />
                            <Tooltip content={<CustomTooltip />} />
                            <Area type="monotone" dataKey="income" name="Daromad" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorIncome)" />
                            <Area type="monotone" dataKey="expense" name="Xarajat" stroke="#f43f5e" strokeWidth={2} fillOpacity={1} fill="url(#colorExpense)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </ChartCard>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <ChartCard
                    title="Kategoriyalar bo'yicha xarajatlar"
                    loading={expenseLoading}
                    empty={!expenseCats?.length}
                >
                    <div className="h-64 flex flex-col sm:flex-row items-center">
                        <div className="h-48 w-full sm:w-1/2">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={expenseCats}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={80}
                                        paddingAngle={2}
                                        dataKey="amount"
                                    >
                                        {expenseCats?.map((_, index) => (
                                            <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip formatter={(value: any) => formatUZS(value)} />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="w-full sm:w-1/2 space-y-2 mt-4 sm:mt-0 pl-0 sm:pl-4">
                            {expenseCats?.slice(0, 5).map((cat, i) => (
                                <div key={cat.category} className="flex justify-between items-center text-xs">
                                    <div className="flex items-center gap-2">
                                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: PIE_COLORS[i % PIE_COLORS.length] }} />
                                        <span className="text-slate-600 truncate max-w-[100px]">{cat.category}</span>
                                    </div>
                                    <span className="font-semibold text-slate-900">{formatUZSCompact(cat.amount)}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </ChartCard>

                <ChartCard
                    title="Kategoriyalar bo'yicha daromad"
                    loading={incomeLoading}
                    empty={!incomeCats?.length}
                >
                    <div className="h-64 flex flex-col sm:flex-row items-center">
                        <div className="h-48 w-full sm:w-1/2">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={incomeCats}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={80}
                                        paddingAngle={2}
                                        dataKey="amount"
                                    >
                                        {incomeCats?.map((_, index) => (
                                            <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip formatter={(value: any) => formatUZS(value)} />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="w-full sm:w-1/2 space-y-2 mt-4 sm:mt-0 pl-0 sm:pl-4">
                            {incomeCats?.slice(0, 5).map((cat, i) => (
                                <div key={cat.category} className="flex justify-between items-center text-xs">
                                    <div className="flex items-center gap-2">
                                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: PIE_COLORS[i % PIE_COLORS.length] }} />
                                        <span className="text-slate-600 truncate max-w-[100px]">{cat.category}</span>
                                    </div>
                                    <span className="font-semibold text-slate-900">{formatUZSCompact(cat.amount)}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </ChartCard>
            </div>
        </div>
    );
};

export default AnalyticsPage;
