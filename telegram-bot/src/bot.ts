import { Bot } from 'grammy';
import { config } from './config';
import { handleStart, handleHelp, handleCategories, handleUndo } from './handlers/commands.handler';
import { handleVoiceMessage } from './handlers/voice.handler';
import { handleCallbackQuery } from './handlers/callback.handler';
import { processIntent } from './handlers/intent.handler';

export function createBot() {
    const bot = new Bot(config.botToken);

    // --- Commands ---
    bot.command('start', handleStart);
    bot.command('help', handleHelp);
    bot.command('categories', handleCategories);
    bot.command('undo', handleUndo);

    // --- Voice messages ---
    bot.on('message:voice', handleVoiceMessage);

    // --- Text messages ---
    bot.on('message:text', async (ctx) => {
        const text = ctx.message.text;
        const telegramId = String(ctx.from?.id);

        // Skip if message starts with "/" (handled by commands above)
        if (text.startsWith('/')) return;

        await processIntent(ctx, text, telegramId, false);
    });

    // --- Inline keyboard callbacks ---
    bot.on('callback_query:data', handleCallbackQuery);

    // --- Global error handler: never crash on bad messages ---
    bot.catch((err) => {
        console.error('[Bot] Unhandled error:', err.error);
        // Attempt to notify the user
        err.ctx?.reply("⚠️ Kutilmagan xatolik yuz berdi. Iltimos, qayta urinib ko'ring.").catch(() => { });
    });

    return bot;
}
