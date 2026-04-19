import { format, parseISO, isValid } from 'date-fns';

function safeParse(dateStr: string): Date {
    const d = parseISO(dateStr);
    return isValid(d) ? d : new Date(dateStr);
}

/**
 * Format date as "19 Apr 2026"
 */
export function formatDate(dateStr: string): string {
    try {
        const date = safeParse(dateStr);
        return new Intl.DateTimeFormat('uz-UZ', { day: 'numeric', month: 'short', year: 'numeric' }).format(date);
    } catch {
        return dateStr;
    }
}

/**
 * Format date as "19 apr"
 */
export function formatDateShort(dateStr: string): string {
    try {
        const date = safeParse(dateStr);
        return new Intl.DateTimeFormat('uz-UZ', { day: 'numeric', month: 'short' }).format(date);
    } catch {
        return dateStr;
    }
}

/**
 * Format date as input value "yyyy-MM-dd"
 */
export function toInputDate(dateStr: string): string {
    try {
        return format(safeParse(dateStr), 'yyyy-MM-dd');
    } catch {
        return dateStr;
    }
}

/**
 * Today as "yyyy-MM-dd"
 */
export function todayISO(): string {
    return format(new Date(), 'yyyy-MM-dd');
}
