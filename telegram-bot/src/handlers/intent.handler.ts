import { Context, InlineKeyboard } from 'grammy';
import * as api from '../services/api.service';
import { getSession, setSession, clearSession } from '../session/session.store';
import {
    formatTransactionConfirmation,
    formatPartialParsed,
    formatTransactionList,
} from '../utils/format';
import { ParsedIntentResult } from '../types';

/**
 * Core intent processor — called after text is ready (from text or voice).
 * Handles follow-up merging, saving, querying, and deleting.
 */
export async function processIntent(
    ctx: Context,
    text: string,
    telegramId: string,
    fromVoice = false,
): Promise<void> {
    // Check for existing partial session and try to merge
    const existing = getSession(telegramId);

    // If we're awaiting edit note input
    if (existing?.awaitingEditNoteForTransactionId) {
        const txId = existing.awaitingEditNoteForTransactionId;
        clearSession(telegramId);
        try {
            const updated = await api.updateTransaction(txId, { note: text.trim() });
            await ctx.reply(`✅ Izoh yangilandi: "${updated.note}"`, { parse_mode: 'HTML' });
        } catch {
            await ctx.reply("⚠️ Izohni yangilashda xatolik yuz berdi. Iltimos, qaytadan urinib ko'ring.");
        }
        return;
    }

    // Show "Transcribed: ..." for voice, so user knows what was understood
    if (fromVoice) {
        await ctx.reply(`🎙 <i>Eshitildi: "${text}"</i>`, { parse_mode: 'HTML' });
    }

    let categoriesList: any[] = [];
    try {
        categoriesList = await api.getCategories() || [];
    } catch { }

    let parsed: ParsedIntentResult;
    try {
        parsed = await api.parseText(text, telegramId, {
            partialParsed: existing?.partialParsed,
            existingCategoriesList: categoriesList.map(c => ({ name: c.name, type: c.type }))
        });
    } catch {
        await ctx.reply(
            "⚠️ Tizim hozir xabaringizni qayta ishlolmaydi. Iltimos, birozdan so'ng harakat qilib ko'ring.",
        );
        return;
    }

    // --- Delete intent ---
    if (parsed.intent === 'delete_last_transaction') {
        try {
            const result = await api.deleteLastTransaction(telegramId);
            await ctx.reply(result.deleted ? "🗑 Oxirgi tranzaksiya o'chirildi." : `ℹ️ ${result.message}`);
        } catch {
            await ctx.reply("⚠️ Oxirgi tranzaksiyani o'chirib bo'lmadi. Iltimos, qayta urinib ko'ring.");
        }
        return;
    }

    // --- Query / Report intent ---
    if (parsed.intent === 'get_report' || parsed.intent === 'query_transactions') {
        try {
            const params: Record<string, unknown> = {};
            if (parsed.reportParams?.type) params.type = parsed.reportParams.type;
            if (parsed.reportParams?.period) params.period = parsed.reportParams.period;
            if (parsed.reportParams?.category) params.search = parsed.reportParams.category;

            const transactions = await api.queryTransactions(params);
            await ctx.reply(formatTransactionList(transactions), { parse_mode: 'HTML' });
        } catch {
            await ctx.reply("⚠️ Tranzaksiyalarni yuklab bo'lmadi. Iltimos, qaytadan urinib ko'ring.");
        }
        return;
    }

    // --- Log income / expense intent ---
    if (parsed.intent === 'log_income' || parsed.intent === 'log_expense') {
        // The backend LLM already merges the context, so `parsed` is the fully merged state.
        const merged = parsed;

        const missingFields = parsed.missingFields || [];

        // If still incomplete, ask follow-up
        if (parsed.needsFollowUp || missingFields.length > 0) {
            setSession(telegramId, { partialParsed: merged });

            const preview = formatPartialParsed(merged);
            const question =
                parsed.followUpQuestion ||
                buildFollowUpQuestion(missingFields, merged.type as string | undefined);

            await ctx.reply(`${preview}\n\n❓ ${question}`, { parse_mode: 'HTML' });
            return;
        }

        // All required fields present — ask for confirmation
        setSession(telegramId, { partialParsed: merged });

        const categories = await api.getCategories() || [];
        const catExists = categories.some(
            c => c.name.toLowerCase() === merged.category?.toLowerCase() && c.type === merged.type
        );

        const preview = formatPartialParsed(merged);
        const keyboard = new InlineKeyboard();

        if (!catExists && merged.category) {
            keyboard.text("✅ Ha, yarat va saqla", 'confirm_create_tx:yes');
            keyboard.text("❌ Bekor qilish", 'confirm_tx:no');
            await ctx.reply(`${preview}\n\n⚠️ Tizimda "${merged.category}" nomli kategoriya topilmadi. Yangi kategoriya yaratib saqlaymi?`, { parse_mode: 'HTML', reply_markup: keyboard });
        } else {
            keyboard.text("✅ Ha, to'g'ri", 'confirm_tx:yes');
            keyboard.text("❌ Yo'q, bekor qilish", 'confirm_tx:no');
            await ctx.reply(`${preview}\n\nBular hammasi to'g'rimi?`, { parse_mode: 'HTML', reply_markup: keyboard });
        }
        return;
    }

    // --- Unknown intent ---
    clearSession(telegramId);
    await ctx.reply(
        `🤔 Kechirasiz, sizni tushunmadim. Quyidagilardan birini yozib ko'ring:\n` +
        `  • <i>"Bugun mijozdan 500,000 tushdi"</i>\n` +
        `  • <i>"Bugun yoqilg'iga 150,000 ketdi"</i>\n` +
        `  • <i>"Bu oy qancha pul sarfladik?"</i>\n\n` +
        `Ko'proq misollar uchun /help komandasini ishlating.`,
        { parse_mode: 'HTML' },
    );
}

/**
 * Build a follow-up question based on what fields are still missing.
 */
function buildFollowUpQuestion(missingFields: string[], type?: string): string {
    if (missingFields.includes('amount')) {
        return "Miqdori qancha?";
    }
    if (missingFields.includes('type')) {
        return "Bu daromadmi yoki xarajat?";
    }
    if (missingFields.includes('category')) {
        const examples =
            type === 'income'
                ? "Sotuv, Mijoz to'lovi, Xizmat daromadi, Boshqa daromad"
                : "Yoqilg'i, Oylik, Ijara, Logistika, Boshqa xarajat";
        return `Bu qaysi kategoriyaga tegishli?\nMisollar: ${examples}`;
    }
    return "Iltimos, qo'shimcha ma'lumot bering.";
}
