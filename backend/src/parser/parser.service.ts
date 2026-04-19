import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import OpenAI from 'openai';

export interface ParsedIntentResult {
    intent: 'log_income' | 'log_expense' | 'get_report' | 'query_transactions' | 'delete_last_transaction' | 'edit_last_transaction' | 'unknown';
    type: 'income' | 'expense' | null;
    amount: number | null;
    category: string | null;
    date: string | null;
    note: string | null;
    missingFields: string[];
    needsFollowUp: boolean;
    followUpQuestion: string | null;
    reportParams?: {
        period: string | null;
        category: string | null;
        type: string | null;
    };
}

@Injectable()
export class ParserService {
    private readonly openai: OpenAI;
    private readonly logger = new Logger(ParserService.name);

    constructor(private readonly configService: ConfigService) {
        const apiKey = this.configService.get<string>('OPENAI_API_KEY');
        this.openai = new OpenAI({ apiKey: apiKey || 'dummy' });
    }

    async parseText(text: string, context?: any): Promise<ParsedIntentResult> {
        const contextStr = context ? `\nContext Information: ${JSON.stringify(context)}\nIntegrate user text with 'partialParsed' context if available. Match any extracted category strictly against 'existingCategoriesList' if conceptually/phonetically similar (e.g., map "satu" or "prodaja" to "Sotuv"). Output the fully merged state.` : '';
        const systemPrompt = `You are a financial AI parser. You understand English, Russian, and Uzbek. ${contextStr}
Your goal is to parse natural language user messages into a strict JSON format exactly matching this structure:
{
  "intent": "log_income" | "log_expense" | "get_report" | "query_transactions" | "delete_last_transaction" | "edit_last_transaction" | "unknown",
  "type": "income" | "expense" | null,
  "amount": number | null,
  "category": string | null,
  "date": "YYYY-MM-DD" | null,
  "note": string | null,
  "missingFields": string[],
  "needsFollowUp": boolean,
  "followUpQuestion": string | null,
  "reportParams": {
    "period": "this_month" | "last_month" | "today" | "this_week" | null,
    "category": string | null,
    "type": "income" | "expense" | null
  }
}

Rules:
- Resolve relative dates (today, yesterday, etc) to absolute dates.
- Output ONLY JSON. No markdown wrappings.
- Do not attempt to guess information. If something is missing, mark needsFollowUp: true.
- If amount is missing, intent=log_income/expense and add "amount" to missingFields.
- Intelligently extract the category from the input text even if implicit (e.g. "oyligim" -> "Oylik", "yoqilg'iga" -> "Yoqilg'i"). Format category names in Title Case.
- If the category absolutely cannot be determined or inferred from the text, add "category" to missingFields.
- Always provide a follow-up question if needsFollowUp is true.
- CRITICAL: The followUpQuestion MUST ALWAYS be written in Uzbek language, regardless of the user's input language.`;

        try {
            const response = await this.openai.chat.completions.create({
                model: this.configService.get<string>('OPENAI_MODEL', 'gpt-4o'),
                messages: [
                    { role: 'system', content: systemPrompt },
                    { role: 'user', content: text },
                ],
                temperature: 0,
                response_format: { type: "json_object" }
            });

            const resultText = response.choices[0].message?.content || '{}';
            return JSON.parse(resultText) as ParsedIntentResult;
        } catch (error) {
            this.logger.error('Error calling OpenAI', error);
            return {
                intent: 'unknown',
                type: null,
                amount: null,
                category: null,
                date: null,
                note: null,
                missingFields: [],
                needsFollowUp: true,
                followUpQuestion: "Kechirasiz, kiritilgan ma'lumotni tushunolmadim.",
            };
        }
    }
}
