import axios, { AxiosError } from 'axios';
import { config } from '../config';
import { ParsedIntentResult, Category, Transaction } from '../types';

const api = axios.create({
    baseURL: config.backendUrl,
    timeout: 15000,
    headers: { 'Content-Type': 'application/json' },
});

function handleError(err: unknown, context: string): never {
    if (err instanceof AxiosError) {
        const msg = err.response?.data?.message || err.message;
        throw new Error(`[${context}] Backend error: ${msg}`);
    }
    throw err;
}

export async function parseText(
    text: string,
    telegramUserId: string,
    context?: any
): Promise<ParsedIntentResult> {
    try {
        const res = await api.post('/bot/parse-text', { text, telegramUserId, context });
        return res.data as ParsedIntentResult;
    } catch (err) {
        handleError(err, 'parseText');
    }
}

export async function parseVoiceResult(
    text: string,
    telegramUserId: string,
    context?: any
): Promise<ParsedIntentResult> {
    try {
        const res = await api.post('/bot/parse-voice-result', { text, telegramUserId, context });
        return res.data as ParsedIntentResult;
    } catch (err) {
        handleError(err, 'parseVoiceResult');
    }
}

/** Save transaction via backend */
export async function logTransaction(payload: {
    telegramUserId: string;
    amount: number;
    type: 'income' | 'expense';
    categoryName: string;
    date: string;
    note?: string;
}): Promise<{ success: boolean; transaction?: Transaction; message?: string }> {
    try {
        const res = await api.post('/bot/log-transaction', payload);
        return res.data;
    } catch (err) {
        handleError(err, 'logTransaction');
    }
}

/** Query transactions via backend */
export async function queryTransactions(params: Record<string, unknown>): Promise<Transaction[]> {
    try {
        const res = await api.post('/bot/query', params);
        return res.data;
    } catch (err) {
        handleError(err, 'queryTransactions');
    }
}

/** Delete last transaction by Telegram user ID */
export async function deleteLastTransaction(
    telegramId: string,
): Promise<{ deleted: boolean; message: string }> {
    try {
        const res = await api.delete(`/bot/last-transaction/${telegramId}`);
        return res.data;
    } catch (err) {
        handleError(err, 'deleteLastTransaction');
    }
}

/** Delete a specific transaction by its ID */
export async function deleteTransaction(id: number): Promise<void> {
    try {
        await api.delete(`/transactions/${id}`);
    } catch (err) {
        handleError(err, 'deleteTransaction');
    }
}

/** Update a transaction field (e.g., note) */
export async function updateTransaction(
    id: number,
    payload: Partial<Pick<Transaction, 'note' | 'amount' | 'date'>>,
): Promise<Transaction> {
    try {
        const res = await api.patch(`/transactions/${id}`, payload);
        return res.data;
    } catch (err) {
        handleError(err, 'updateTransaction');
    }
}

/** Fetch available categories from backend */
export async function getCategories(): Promise<Category[]> {
    try {
        const res = await api.get('/categories');
        return res.data;
    } catch (err) {
        handleError(err, 'getCategories');
    }
}

/** Create a new category */
export async function createCategory(payload: { name: string; type: 'income' | 'expense' }): Promise<Category> {
    try {
        const res = await api.post('/categories', payload);
        return res.data;
    } catch (err) {
        handleError(err, 'createCategory');
    }
}
