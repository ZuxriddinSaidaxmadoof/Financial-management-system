# Business Finance Manager — Telegram Bot

A grammY-based Telegram bot providing a conversational interface to the Business Finance Manager backend.

## Features

- 💬 **Text & 🎙 Voice messages** — voice is auto-transcribed using OpenAI Whisper
- 🧠 **Smart parsing** — sends text to backend LLM parser for intent detection
- ✅ **Transaction logging** — income and expenses with confirmation
- 🔄 **Follow-up flow** — asks for missing fields if data is incomplete
- 📊 **Query & reports** — ask questions about your finance data in natural language
- 🗑 **Delete last** — `/undo` command or natural language
- ✏️ **Inline edit** — delete or edit note directly after saving

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Environment Variables

```bash
cp .env.example .env
```

Edit `.env` and fill in:

| Variable | Description |
|----------|-------------|
| `BOT_TOKEN` | Your Telegram bot token from [@BotFather](https://t.me/BotFather) |
| `BACKEND_URL` | URL of the running backend API (e.g. `http://localhost:3000`) |
| `OPENAI_API_KEY` | OpenAI API key for Whisper voice transcription |
| `OPENAI_MODEL` | Optional, defaults to `gpt-4o` |

### 3. Run (Development)

```bash
npm run dev
```

### 4. Run (Production)

```bash
npm run build
npm start
```

## Commands

| Command | Description |
|---------|-------------|
| `/start` | Welcome message with examples |
| `/help` | Show help and sample phrases |
| `/categories` | Show available income & expense categories |
| `/undo` | Delete the last recorded transaction |

## Natural Language Examples

- `"Bugun 500 ming yoqilg'iga ketdi"` — log fuel expense in Uzbek
- `"Today we received 2 million from a client"` — log income
- `"How much did we spend this month?"` — query report
- `"Delete the last one"` — delete last transaction

## Architecture

```
src/
  index.ts            — Entry point, starts bot
  bot.ts              — Bot assembly, all handlers registered
  config/             — Env config loader
  types/              — TypeScript interfaces
  session/            — In-memory session store (pending follow-ups)
  services/
    api.service.ts    — Backend API wrapper (axios)
  utils/
    transcribe.ts     — OpenAI Whisper transcription
    format.ts         — Message formatting helpers
  handlers/
    commands.handler.ts   — /start, /help, /categories, /undo
    intent.handler.ts     — Core intent processor (save, query, delete)
    voice.handler.ts      — Voice message download & transcription
    callback.handler.ts   — Inline keyboard button callbacks
```

## Notes

- Session data is **in-memory only** — restarting the bot clears pending states
- The bot does **not store any data** — all data goes through the backend API
- Voice transcription requires a valid `OPENAI_API_KEY`
