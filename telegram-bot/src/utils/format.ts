import { Transaction, Category } from '../types';

/** Format a number as Uzbek sum currency with commas */
export function formatAmount(amount: number | string): string {
    return Number(amount).toLocaleString('en-US') + ' UZS';
}

/** Format a date string to a readable format */
export function formatDate(date: string | Date): string {
    return new Date(date).toISOString().split('T')[0];
}

/** Format a saved transaction as a human-readable confirmation */
export function formatTransactionConfirmation(tx: Transaction): string {
    const emoji = tx.type === 'income' ? '✅' : '📤';
    const label = tx.type === 'income' ? 'Daromad saqlandi' : 'Xarajat saqlandi';
    const lines = [
        `${emoji} <b>${label} muvaffaqiyatli saqlandi</b>`,
        `━━━━━━━━━━━━━━━━`,
        `💰 <b>Miqdori:</b> ${formatAmount(tx.amount)}`,
        `📂 <b>Kategoriya:</b> ${tx.category?.name || 'Noma\'lum'}`,
        `📅 <b>Sana:</b> ${formatDate(tx.date)}`,
    ];
    if (tx.note) lines.push(`📝 <b>Izoh:</b> ${tx.note}`);
    return lines.join('\n');
}

/** Format a list of categories grouped by type */
export function formatCategoryList(categories: Category[]): string {
    const income = categories.filter((c) => c.type === 'income');
    const expense = categories.filter((c) => c.type === 'expense');

    const lines: string[] = ['<b>📊 Mavjud Kategoriyalar</b>\n'];

    if (income.length) {
        lines.push('<b>💚 Daromad</b>');
        income.forEach((c) => lines.push(`  • ${c.name}`));
    }

    if (expense.length) {
        lines.push('\n<b>🔴 Xarajat</b>');
        expense.forEach((c) => lines.push(`  • ${c.name}`));
    }

    return lines.join('\n');
}

/** Format a partial parsed result as an "I understood" preview */
export function formatPartialParsed(parsed: {
    type?: string | null;
    amount?: number | null;
    category?: string | null;
    date?: string | null;
    note?: string | null;
}): string {
    const lines: string[] = ['<b>Hozirgacha quyidagilarni tushundim:</b>'];
    if (parsed.type) lines.push(`  • Turi: ${parsed.type}`);
    if (parsed.amount) lines.push(`  • Miqdori: ${formatAmount(parsed.amount)}`);
    if (parsed.category) lines.push(`  • Kategoriya: ${parsed.category}`);
    if (parsed.date) lines.push(`  • Sana: ${parsed.date}`);
    if (parsed.note) lines.push(`  • Izoh: ${parsed.note}`);
    return lines.join('\n');
}

/** Format a list of recent transactions */
export function formatTransactionList(transactions: Transaction[]): string {
    if (!transactions.length) return 'Ushbu muddat uchun tranzaksiyalar topilmadi.';

    const totalIncome = transactions
        .filter((t) => t.type === 'income')
        .reduce((s, t) => s + Number(t.amount), 0);
    const totalExpense = transactions
        .filter((t) => t.type === 'expense')
        .reduce((s, t) => s + Number(t.amount), 0);

    const lines: string[] = [
        `<b>📋 Tranzaksiyalar (${transactions.length})</b>`,
        `💚 Daromad: ${formatAmount(totalIncome)}`,
        `🔴 Xarajat: ${formatAmount(totalExpense)}`,
        `📊 Sof foyda: ${formatAmount(totalIncome - totalExpense)}`,
        '',
    ];

    for (const tx of transactions.slice(0, 10)) {
        const emoji = tx.type === 'income' ? '💚' : '🔴';
        lines.push(
            `${emoji} ${formatAmount(tx.amount)} — ${tx.category?.name || '?'} (${formatDate(tx.date)})`,
        );
    }

    return lines.join('\n');
}
