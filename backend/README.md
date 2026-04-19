# Business Finance Manager Backend

A production-style MVP backend for a Business Finance Manager.

## Features
- **Transactions & Categories Module:** Tracks income and expressions securely. Built-in system validation.
- **Bot Integration & OpenAI Parser:** Understands Uzbek, Russian, and English inputted through Telegram bot messages by invoking an OpenAI LLM intelligent parsing. Resolves dates, types, and amounts, ensuring that a valid data state is maintained.
- **Analytics & Overview:** Quickly grab key metrics for dashboards including PNL and aggregate graphs.
- **Health Check & Swagger Documentation:** Swagger API is globally accessible via `/api`.

## Technology Stack
- NextJS (TypeScript)
- TypeORM (PostgreSQL)
- class-validator
- OpenAI GPT 4
- Swagger UI

## Installation

1. Copy `.env.example` to `.env` and fill out all variable credentials.
\`\`\`bash
cp .env.example .env
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Start development server:
\`\`\`bash
npm run start:dev
\`\`\`

## Seeding
The backend is using `typeorm.synchronize=true` to easily sync schema structures.
As soon as you spin up `npm run start:dev`, `SeedService` will inject the initial category states into the DB if it is empty.

## Documentations
Go to `http://localhost:3000/api` to interface with all Swagger endpoint definitions.
