import { Controller, Post, Body, Delete, Param } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { ParserService } from '../parser/parser.service';
import { TransactionsService } from '../transactions/transactions.service';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BotMessageLog } from './entities/bot-message-log.entity';
import { ParseTextDto, LogTransactionDto } from './dto/bot.dto';
import { TransactionSource, TransactionType } from '../common/enums';
import { CategoriesService } from '../categories/categories.service';

@ApiTags('bot')
@Controller('bot')
export class BotIntegrationController {
    constructor(
        private readonly parserService: ParserService,
        private readonly transactionsService: TransactionsService,
        private readonly categoriesService: CategoriesService,
        @InjectRepository(BotMessageLog)
        private readonly botMessageLogRepo: Repository<BotMessageLog>,
    ) { }

    @Post('parse-text')
    @ApiOperation({ summary: 'Parse raw text from Telegram bot' })
    async parseText(@Body() input: ParseTextDto) {
        const parsed = await this.parserService.parseText(input.text, input.context);

        if (input.telegramUserId) {
            const log = this.botMessageLogRepo.create({
                telegramUserId: input.telegramUserId,
                rawText: input.text,
                parsedIntent: parsed.intent,
                parsedPayload: parsed,
            });
            await this.botMessageLogRepo.save(log);
        }

        return parsed;
    }

    @Post('parse-voice-result')
    @ApiOperation({ summary: 'Parse transcribed voice message result' })
    async parseVoice(@Body() input: ParseTextDto) {
        // Uses the same logic but separated per requirements if needed for future logic
        return this.parseText(input);
    }

    @Post('log-transaction')
    @ApiOperation({ summary: 'Log a structured transaction coming from parsed response' })
    async logTransaction(@Body() data: any) {
        // In a real scenario, this would create user if needed, and map the category
        // Just a placeholder to show business logic
        const { amount, type, date, note, categoryName } = data;

        // We must find the category first, if missing return error
        const category = await this.categoriesService.findByNameAndType(categoryName, type as TransactionType);
        if (!category) {
            return { success: false, message: 'Category not found, cannot save.' };
        }

        try {
            const tx = await this.transactionsService.create({
                amount: Number(amount),
                type: type as TransactionType,
                date: date || new Date().toISOString(),
                note: note,
                source: TransactionSource.TELEGRAM,
                categoryId: category.id,
            });
            return { success: true, transaction: tx };
        } catch (e) {
            return { success: false, message: 'Failed to create transaction', error: e.message };
        }
    }

    @Post('query')
    @ApiOperation({ summary: 'Query transactions specifically for the bot UI' })
    async query(@Body() data: any) {
        return this.transactionsService.findAll(data);
    }

    @Delete('last-transaction/:telegramId')
    @ApiOperation({ summary: 'Delete last bot transaction safely' })
    async deleteLast(@Param('telegramId') telegramId: string) {
        return this.transactionsService.deleteLastByTelegramId(telegramId);
    }
}
