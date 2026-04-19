import 'dotenv/config';
import { createBot } from './bot';

async function main() {
    const bot = createBot();

    console.log('🚀 Business Finance Manager Bot is starting...');

    // Graceful shutdown
    process.on('SIGINT', () => {
        console.log('\n🛑 Bot stopping...');
        bot.stop();
        process.exit(0);
    });
    process.on('SIGTERM', () => {
        console.log('\n🛑 Bot stopping...');
        bot.stop();
        process.exit(0);
    });

    await bot.start({
        onStart: (info) => {
            console.log(`✅ Bot @${info.username} is running!`);
            console.log(`📡 Connected to backend: ${process.env.BACKEND_URL}`);
        },
    });
}

main().catch((err) => {
    console.error('❌ Fatal error starting bot:', err);
    process.exit(1);
});
