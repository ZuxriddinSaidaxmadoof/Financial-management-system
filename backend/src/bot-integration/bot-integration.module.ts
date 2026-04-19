import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BotIntegrationController } from './bot-integration.controller';
import { ParserModule } from '../parser/parser.module';
import { TransactionsModule } from '../transactions/transactions.module';
import { CategoriesModule } from '../categories/categories.module';
import { BotMessageLog } from './entities/bot-message-log.entity';

@Module({
    imports: [
        TypeOrmModule.forFeature([BotMessageLog]),
        ParserModule,
        TransactionsModule,
        CategoriesModule,
    ],
    controllers: [BotIntegrationController],
})
export class BotIntegrationModule { }
