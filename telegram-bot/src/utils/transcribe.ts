import fs from 'fs';
import https from 'https';
import http from 'http';
import path from 'path';
import os from 'os';
import OpenAI from 'openai';
import { config } from '../config';

const openai = new OpenAI({ apiKey: config.openaiApiKey });

/**
 * Download a file from a URL to a temp location.
 */
function downloadFile(url: string, dest: string): Promise<void> {
    return new Promise((resolve, reject) => {
        const client = url.startsWith('https') ? https : http;
        const file = fs.createWriteStream(dest);
        client.get(url, (response) => {
            response.pipe(file);
            file.on('finish', () => file.close(() => resolve()));
        }).on('error', (err) => {
            fs.unlink(dest, () => { });
            reject(err);
        });
    });
}

/**
 * Transcribe an audio file URL (Telegram OGG voice) using OpenAI Whisper.
 * Returns the transcribed text.
 */
export async function transcribeVoice(fileUrl: string): Promise<string> {
    const tmpFile = path.join(os.tmpdir(), `voice_${Date.now()}.oga`);

    try {
        await downloadFile(fileUrl, tmpFile);

        const transcription = await openai.audio.transcriptions.create({
            file: fs.createReadStream(tmpFile),
            model: 'whisper-1',
            response_format: 'text',
        });

        return typeof transcription === 'string' ? transcription : (transcription as any).text;
    } finally {
        // Clean up temp file
        fs.unlink(tmpFile, () => { });
    }
}
