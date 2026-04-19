# Business Finance Manager (Standard Edition)

An AI-integrated financial management system designed for Small and Medium-sized Businesses (SMBs).

## 🚀 Key Features

-   **🤖 Intelligent Telegram Bot:** Easily log income and expenses via text or voice messages (powered by OpenAI Whisper).
-   **📊 Professional Dashboard:** A sleek and modern web interface to track your business health in real-time.
-   **🧠 AI Automation:** Smart transaction categorization and analysis using OpenAI GPT-4o.
-   **🇺🇿 Full Localization:** The bot, dashboard, and database are fully localized for the Uzbek market.
-   **📈 Analytical Charts:** Visual insights into income and expense dynamics.

## ✨ Advantages

-   **Simplicity:** Manage complex finances through simple natural language conversations.
-   **Control:** Keep a constant eye on every penny spent and earned.
-   **Flexibility:** Create new categories on-the-fly directly through the bot.

## 🛠 Tech Stack

-   **Backend:** NestJS, PostgreSQL, TypeORM
-   **Frontend:** React, Vite, Tailwind CSS, TanStack Query
-   **Bot:** Telegraf, OpenAI (GPT-4o, Whisper)

## 🏃 Getting Started

### 1. Setup Backend
```bash
cd backend
npm install
# Configure .env (DB_HOST, OPENAI_API_KEY, etc.)
npm run start:dev
```

### 2. Setup Frontend
```bash
cd frontend
npm install
npm run dev
```

### 3. Setup Telegram Bot
```bash
cd telegram-bot
npm install
# Configure .env (BOT_TOKEN, API_URL)
npm run dev
```

---
*Developed with the specific needs of entrepreneurs in Uzbekistan in mind.*
