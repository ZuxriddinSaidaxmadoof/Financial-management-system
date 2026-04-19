import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './database/database.module';
import { CategoriesModule } from './categories/categories.module';
import { TransactionsModule } from './transactions/transactions.module';
import { BotIntegrationModule } from './bot-integration/bot-integration.module';
import { ParserModule } from './parser/parser.module';
import { OverviewModule } from './overview/overview.module';
import { AnalyticsModule } from './analytics/analytics.module';
import { HealthModule } from './health/health.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    DatabaseModule,
    CategoriesModule,
    TransactionsModule,
    BotIntegrationModule,
    ParserModule,
    OverviewModule,
    AnalyticsModule,
    HealthModule,
  ],
})
export class AppModule { }
