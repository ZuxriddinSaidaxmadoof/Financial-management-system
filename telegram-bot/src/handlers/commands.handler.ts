import { Context } from 'grammy';
import * as api from '../services/api.service';
import { formatCategoryList } from '../utils/format';

export async function handleStart(ctx: Context): Promise<void> {
    await ctx.reply(
        `👋 <b>Xush kelibsiz! Men sizning sun'iy intellektga asoslangan moliyaviy yordamchingizman.</b>\n\n` +
        `Men sizga biznesingizning daromad va xarajatlarini hisobga olish, hisobotlarni ko'rish va tranzaksiyalarni boshqarishda yordam beraman.\n\n` +
        `<b>Nimalar qila olasiz:</b>\n` +
        `  💚 Daromad qo'shish:  <i>"Bugun 500 ming sotuvdan tushdi"</i>\n` +
        `  🔴 Xarajat qo'shish:  <i>"Bugun yoqilg'iga 200,000 sarfladik"</i>\n` +
        `  📊 Hisobotlar so'rash:  <i>"Shu oy qancha pul sarfladik?"</i>\n` +
        `  🗑 Oxirgisini yechish:  /undo yoki <i>"oxirgi tranzaksiyani o'chirib tashla"</i>\n\n` +
        `🎙 <b>Ovozli xabarlar ham qabul qilinadi!</b> Shunchaki ovozli xabar yuboring.\n\n` +
        `<b>Mavjud buyruqlar:</b>\n` +
        `/help — Yordamni ko'rsatish\n` +
        `/categories — Daromad va xarajat kategoriyalarini ko'rish\n` +
        `/undo — Oxirgi yozib olingan tranzaksiyani o'chirish`,
        { parse_mode: 'HTML' },
    );
}

export async function handleHelp(ctx: Context): Promise<void> {
    await ctx.reply(
        `<b>📖 Yordam — Biznes Moliya Yordamchisi</b>\n\n` +
        `<b>Tranzaksiyalarni kiritish:</b>\n` +
        `  <i>"Bugun mijozdan 500,000 kelib tushdi"</i>\n` +
        `  <i>"Bugun yoqilg'iga 150,000 ketdi"</i>\n` +
        `  <i>"Kecha logistika uchun 300 ming sarflandi"</i>\n\n` +
        `<b>Hisobotlar so'rash:</b>\n` +
        `  <i>"Bu oydagi daromadimiz qancha?"</i>\n` +
        `  <i>"Oylik ish haqi uchun qancha ketdi?"</i>\n\n` +
        `<b>Tranzaksiyalarni boshqarish:</b>\n` +
        `  /undo — Oxirgi tranzaksiyani bekor qilish\n` +
        `  <i>"Oxirgisini o'chir"</i>\n\n` +
        `<b>Boshqa buyruqlar:</b>\n` +
        `/categories — Barcha kategoriyalarni ko'rish\n` +
        `/start — Xush kelibsiz xabarini ko'rsatish\n\n` +
        `🎙 Ovozli xabarlar xuddi yozma kabi ishlaydi!`,
        { parse_mode: 'HTML' },
    );
}

export async function handleCategories(ctx: Context): Promise<void> {
    try {
        const categories = await api.getCategories();
        const text = formatCategoryList(categories);
        await ctx.reply(text, { parse_mode: 'HTML' });
    } catch {
        await ctx.reply(
            "⚠️ Kategoriyalarni yuklab bo'lmadi. Tizim ishlayotganini tekshiring.",
        );
    }
}

export async function handleUndo(ctx: Context): Promise<void> {
    const telegramId = String(ctx.from?.id);
    try {
        const result = await api.deleteLastTransaction(telegramId);
        if (result.deleted) {
            await ctx.reply("🗑 Oxirgi tranzaksiya muvaffaqiyatli o'chirildi.");
        } else {
            await ctx.reply(`ℹ️ ${result.message || "O'chirish uchun tranzaksiya topilmadi."}`);
        }
    } catch {
        await ctx.reply("⚠️ Oxirgi tranzaksiyani o'chirishda xatolik yuz berdi. Iltimos, qayta urinib ko'ring.");
    }
}
