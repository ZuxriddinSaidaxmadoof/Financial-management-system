import 'dotenv/config';

export const config = {
    botToken: process.env.BOT_TOKEN || '',
    backendUrl: process.env.BACKEND_URL || 'http://localhost:3000',
    openaiApiKey: process.env.OPENAI_API_KEY || '',
    openaiModel: process.env.OPENAI_MODEL || 'gpt-4o',
};

if (!config.botToken) {
    throw new Error('BOT_TOKEN is required. Set it in .env file.');
}
if (!config.backendUrl) {
    throw new Error('BACKEND_URL is required. Set it in .env file.');
}
