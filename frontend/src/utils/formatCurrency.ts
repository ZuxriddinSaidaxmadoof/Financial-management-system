/**
 * Format a number as UZS currency.
 * e.g. 1500000 → "1 500 000 UZS"
 */
export function formatUZS(amount: number): string {
    return (
        new Intl.NumberFormat('ru-RU', {
            style: 'decimal',
            maximumFractionDigits: 0,
            minimumFractionDigits: 0,
        }).format(Math.abs(amount)) + ' so\'m'
    );
}

/**
 * Format a number as compact UZS (for small spaces).
 * e.g. 1500000 → "1.5 mln so'm"
 */
export function formatUZSCompact(amount: number): string {
    const abs = Math.abs(amount);
    if (abs >= 1_000_000_000) {
        return (amount / 1_000_000_000).toFixed(1).replace(/\.0$/, '') + ' mlrd so\'m';
    }
    if (abs >= 1_000_000) {
        return (amount / 1_000_000).toFixed(1).replace(/\.0$/, '') + ' mln so\'m';
    }
    if (abs >= 1_000) {
        return (amount / 1_000).toFixed(0) + ' ming so\'m';
    }
    return formatUZS(amount);
}

/**
 * Calculate the change percentage between current and previous value.
 */
export function calcChangePercent(current: number, previous: number): number | null {
    if (previous === 0) return null;
    return ((current - previous) / previous) * 100;
}
