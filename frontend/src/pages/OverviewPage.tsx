import React from 'react';
import { useOverview } from '@/hooks/useOverview';
import StatCard from '@/components/StatCard';
import QuickAddTransactionForm from '@/components/QuickAddTransactionForm';
import { formatDateShort } from '@/utils/formatDate';
import { formatUZS } from '@/utils/formatCurrency';
import { TypeBadge, CategoryPill } from '@/components/Badges';
import EmptyState from '@/components/EmptyState';
import { LayoutDashboard, MessageSquare } from 'lucide-react';

const OverviewPage: React.FC = () => {
    const { data: overview, isLoading, error } = useOverview('this_month');

    if (error) {
        return <div className="text-expense-600">Ma'lumotlarni yuklab bo'lmadi.</div>;
    }

    const isCompletelyEmpty =
        !isLoading &&
        overview?.totalIncome === 0 &&
        overview?.totalExpenses === 0 &&
        overview.recentTransactions.length === 0;

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Top Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <StatCard
                    label="Umumiy daromad"
                    value={overview?.totalIncome ?? 0}
                    previousValue={overview?.previousPeriodIncome}
                    variant="income"
                    loading={isLoading}
                />
                <StatCard
                    label="Umumiy xarajatlar"
                    value={overview?.totalExpenses ?? 0}
                    previousValue={overview?.previousPeriodExpenses}
                    variant="expense"
                    loading={isLoading}
                />
                <StatCard
                    label="Sof balans"
                    value={overview?.net ?? 0}
                    previousValue={overview?.previousPeriodNet}
                    variant="net"
                    loading={isLoading}
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Recent Transactions */}
                <div className="lg:col-span-2 space-y-4">
                    <h2 className="text-base font-semibold text-slate-800">Oxirgi tranzaksiyalar</h2>

                    {isCompletelyEmpty ? (
                        <div className="card p-8">
                            <EmptyState
                                icon={LayoutDashboard}
                                title="Dashboardga xush kelibsiz!"
                                description="Siz hali hech qanday tranzaksiya yozmagansiz. O'ng tomondagi shakldan foydalanib birinchi tranzaksiyangizni qo'shing yoki Telegram botiga xabar yuboring."
                            />
                            <div className="mt-8 bg-blue-50 rounded-xl p-5 border border-blue-100 max-w-sm mx-auto text-left">
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                                        <MessageSquare size={16} className="text-blue-600" />
                                    </div>
                                    <h4 className="text-sm font-semibold text-blue-900">Telegram Botni sinab ko'ring</h4>
                                </div>
                                <p className="text-xs text-blue-700 mb-2">Siz quyidagi kabi xabar yozishingiz yoki ovozli xabar yuborishingiz mumkin:</p>
                                <ul className="text-xs text-blue-800 space-y-1.5 font-medium pl-4 list-disc marker:text-blue-400">
                                    <li>"Bugun taksiga 150,000 so'm sarfladim"</li>
                                    <li>"Mijoz veb-dizayn uchun 5,000,000 so'm to'ladi"</li>
                                    <li>"500 mingga ofis jihozlarini sotib oldim"</li>
                                </ul>
                            </div>
                        </div>
                    ) : (
                        <div className="card divide-y divide-slate-100">
                            {isLoading ? (
                                Array.from({ length: 5 }).map((_, i) => (
                                    <div key={i} className="p-4 flex gap-4">
                                        <div className="shimmer h-10 w-10 rounded-full" />
                                        <div className="flex-1 space-y-2">
                                            <div className="shimmer h-4 w-1/3 rounded" />
                                            <div className="shimmer h-3 w-1/4 rounded" />
                                        </div>
                                    </div>
                                ))
                            ) : overview?.recentTransactions.length === 0 ? (
                                <div className="p-8 text-center text-slate-500 text-sm">
                                    Ushbu davrda tranzaksiyalar yo'q.
                                </div>
                            ) : (
                                overview?.recentTransactions.map((t) => (
                                    <div key={t.id} className="flex items-center justify-between p-4 hover:bg-slate-50/50 transition-colors">
                                        <div className="flex items-center gap-4">
                                            <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${t.type === 'income' ? 'bg-income-50 text-income-600' : 'bg-expense-50 text-expense-600'
                                                }`}>
                                                <CategoryPill name={t.category?.name ?? 'Noma\'lum'} type={t.type} />
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-slate-900">
                                                    {t.note || t.category?.name || 'Tranzaksiya'}
                                                </p>
                                                <p className="text-xs text-slate-500">{formatDateShort(t.date)}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className={`text-sm font-bold tabular-nums ${t.type === 'income' ? 'text-income-600' : 'text-slate-900'
                                                }`}>
                                                {t.type === 'income' ? '+' : '-'}{formatUZS(t.amount)}
                                            </p>
                                            <TypeBadge type={t.type} />
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    )}
                </div>

                {/* Quick Add Form */}
                <div className="lg:col-span-1">
                    <div className="sticky top-6">
                        <QuickAddTransactionForm />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OverviewPage;
