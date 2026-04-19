export interface ParsedIntentResult {
    intent:
    | 'log_income'
    | 'log_expense'
    | 'get_report'
    | 'query_transactions'
    | 'delete_last_transaction'
    | 'edit_last_transaction'
    | 'unknown';
    type: 'income' | 'expense' | null;
    amount: number | null;
    category: string | null;
    date: string | null;
    note: string | null;
    missingFields: string[];
    needsFollowUp: boolean;
    followUpQuestion: string | null;
    reportParams?: {
        period: string | null;
        category: string | null;
        type: string | null;
    };
}

export interface Category {
    id: number;
    name: string;
    type: 'income' | 'expense';
    isDefault: boolean;
}

export interface Transaction {
    id: number;
    amount: number;
    type: 'income' | 'expense';
    date: string;
    note?: string;
    source: 'telegram' | 'dashboard';
    category: Category;
}

export interface BotApiResponse<T = unknown> {
    success: boolean;
    data?: T;
    message?: string;
}
