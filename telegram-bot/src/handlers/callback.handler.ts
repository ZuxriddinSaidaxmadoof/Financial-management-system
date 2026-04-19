import { Context, InlineKeyboard } from 'grammy';
import * as api from '../services/api.service';
import { setSession, getSession, clearSession } from '../session/session.store';
import { formatTransactionConfirmation } from '../utils/format';

/**
 * Handle inline keyboard button callbacks (Delete / Edit note after save).
 */
export async function handleCallbackQuery(ctx: Context): Promise<void> {
    const data = ctx.callbackQuery?.data;
    const telegramId = String(ctx.from?.id);

    if (!data) {
        await ctx.answerCallbackQuery("Noma'lum amal");
        return;
    }

    // --- Confirm transaction ---
    if (data.startsWith('confirm_tx:') || data.startsWith('confirm_create_tx:')) {
        const answer = data.split(':')[1];
        const isCreate = data.startsWith('confirm_create_tx:');

        if (answer === 'no') {
            clearSession(telegramId);
            await ctx.editMessageText("❌ Tranzaksiya bekor qilindi.");
            await ctx.answerCallbackQuery("Bekor qilindi");
            return;
        }

        const existing = getSession(telegramId);
        const merged = existing?.partialParsed;

        if (!merged || !merged.amount || !merged.type || !merged.category) {
            await ctx.editMessageText("⚠️ Seans muddati tugagan. Iltimos, tranzaksiyani boshidan kiriting.");
            await ctx.answerCallbackQuery();
            return;
        }

        if (isCreate) {
            try {
                await api.createCategory({ name: merged.category, type: merged.type as 'income' | 'expense' });
            } catch {
                await ctx.editMessageText("⚠️ Kategoriyani yaratishda xatolik yuz berdi.");
                await ctx.answerCallbackQuery();
                return;
            }
        }

        clearSession(telegramId);
        try {
            const result = await api.logTransaction({
                telegramUserId: telegramId,
                amount: merged.amount as number,
                type: merged.type as 'income' | 'expense',
                categoryName: merged.category as string,
                date: merged.date || new Date().toISOString().split('T')[0],
                note: merged.note ?? undefined,
            });

            if (!result.success || !result.transaction) {
                await ctx.editMessageText(
                    `⚠️ Saqlab bo'lmadi: ${result.message || "Noma'lum xatolik"}.\n\nIltimos, qaytadan urinib ko'ring.`
                );
                return;
            }

            const tx = result.transaction;
            const confirmText = formatTransactionConfirmation(tx);

            const keyboard = new InlineKeyboard()
                .text("🗑 O'chirish", `delete_tx:${tx.id}`)
                .text("✏️ Izohni tahrirlash", `edit_note:${tx.id}`);

            await ctx.editMessageText(confirmText, {
                parse_mode: 'HTML',
                reply_markup: keyboard,
            });
            await ctx.answerCallbackQuery("Saqlandi!");
        } catch {
            await ctx.editMessageText("⚠️ Tranzaksiyani saqlashda xatolik. Tizim vaqtincha xizmat ko'rsatmayotgan bo'lishi mumkin.");
            await ctx.answerCallbackQuery();
        }
        return;
    }

    // --- Delete a specific transaction by ID ---
    if (data.startsWith('delete_tx:')) {
        const txId = parseInt(data.split(':')[1], 10);
        try {
            await api.deleteTransaction(txId);
            await ctx.editMessageText("🗑 Tranzaksiya o'chirildi.");
            await ctx.answerCallbackQuery("O'chirildi!");
        } catch {
            await ctx.answerCallbackQuery("⚠️ O'chirib bo'lmadi. Iltimos, qayta urinib ko'ring.");
        }
        return;
    }

    // --- Begin edit note flow ---
    if (data.startsWith('edit_note:')) {
        const txId = parseInt(data.split(':')[1], 10);
        setSession(telegramId, {
            partialParsed: {},
            awaitingEditNoteForTransactionId: txId,
        });
        await ctx.answerCallbackQuery();
        await ctx.reply("✏️ Qanday izoh qo'shmoqchisiz ? Uni hozir yozib yuboring:");
        return;
    }

    await ctx.answerCallbackQuery();
}
