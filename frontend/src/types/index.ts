// ─── Enums ───────────────────────────────────────────────────────────────────

export type TransactionType = 'income' | 'expense';
export type TransactionSource = 'telegram' | 'dashboard';

// ─── Entities ─────────────────────────────────────────────────────────────────

export interface Category {
    id: number;
    name: string;
    type: TransactionType;
    isDefault: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface Transaction {
    id: number;
    amount: number;
    type: TransactionType;
    date: string;
    note?: string;
    source: TransactionSource;
    category: Category;
    categoryId: number;
    createdAt: string;
    updatedAt: string;
}

// ─── Overview ─────────────────────────────────────────────────────────────────

export interface OverviewData {
    totalIncome: number;
    totalExpenses: number;
    net: number;
    previousPeriodIncome: number;
    previousPeriodExpenses: number;
    previousPeriodNet: number;
    recentTransactions: Transaction[];
}

// ─── Analytics ────────────────────────────────────────────────────────────────

export interface CashflowPoint {
    date: string;
    income: number;
    expense: number;
    net: number;
}

export interface CategoryStat {
    category: string;
    amount: number;
    count: number;
}

// ─── DTOs ─────────────────────────────────────────────────────────────────────

export interface CreateTransactionDto {
    amount: number;
    type: TransactionType;
    date: string;
    note?: string;
    source: TransactionSource;
    categoryId: number;
}

export interface UpdateTransactionDto {
    amount?: number;
    type?: TransactionType;
    date?: string;
    note?: string;
    categoryId?: number;
}

export interface TransactionFilters {
    type?: TransactionType;
    categoryId?: number;
    startDate?: string;
    endDate?: string;
    search?: string;
}

export interface CreateCategoryDto {
    name: string;
    type: TransactionType;
}

export interface UpdateCategoryDto {
    name?: string;
    type?: TransactionType;
}

// ─── Period ───────────────────────────────────────────────────────────────────

export type Period = 'this_month' | 'last_month' | 'this_year';

export const PERIOD_LABELS: Record<Period, string> = {
    this_month: 'Shu oy',
    last_month: 'O\'tgan oy',
    this_year: 'Shu yil',
};
