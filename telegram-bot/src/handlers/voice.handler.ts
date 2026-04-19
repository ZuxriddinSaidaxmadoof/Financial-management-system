import { Context } from 'grammy';
import { transcribeVoice } from '../utils/transcribe';
import { processIntent } from './intent.handler';

export async function handleVoiceMessage(ctx: Context): Promise<void> {
    const telegramId = String(ctx.from?.id);
    const voice = ctx.message?.voice;

    if (!voice) {
        await ctx.reply("⚠️ Ovozli xabarni tushunib bo'lmadik. Iltimos, qaytadan urinib ko'ring.");
        return;
    }

    const thinkingMsg = await ctx.reply('🎙 Ovozli xabaringiz transkripsiya qilinmoqda...');

    try {
        // Get the file download URL from Telegram
        const file = await ctx.api.getFile(voice.file_id);
        const fileUrl = `https://api.telegram.org/file/bot${process.env.BOT_TOKEN}/${file.file_path}`;

        const transcribedText = await transcribeVoice(fileUrl);

        if (!transcribedText || !transcribedText.trim()) {
            await ctx.reply("⚠️ Ovozli xabarni aniqlay olmadik. Iltimos, aniqroq gapiring yoki matn orqali yuboring.");
            return;
        }

        // Hand off to intent processor (fromVoice=true shows the "I heard: ..." message)
        await processIntent(ctx, transcribedText.trim(), telegramId, true);
    } catch (err) {
        console.error('[VoiceHandler] Error:', err);
        await ctx.reply('⚠️ Ovozli xabarni transkripsiya qilishda xatolik yuz berdi. Matn orqali yozib yuborishingiz mumkin.');
    }
}
