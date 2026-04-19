import { ParsedIntentResult } from '../types';

/**
 * In-memory session store keyed by Telegram user ID.
 * Holds pending (incomplete) parsed transaction data while user resolves missing fields.
 */
export interface PendingSession {
    partialParsed: Partial<ParsedIntentResult>;
    awaitingEditNoteForTransactionId?: number;
}

const sessions = new Map<string, PendingSession>();

export function getSession(telegramId: string): PendingSession | undefined {
    return sessions.get(telegramId);
}

export function setSession(telegramId: string, data: PendingSession): void {
    sessions.set(telegramId, data);
}

export function clearSession(telegramId: string): void {
    sessions.delete(telegramId);
}
