import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { AnalyticsService } from './analytics.service';
import { TransactionType } from '../common/enums';

@ApiTags('analytics')
@Controller('analytics')
export class AnalyticsController {
    constructor(private readonly analyticsService: AnalyticsService) { }

    @Get('cashflow')
    @ApiOperation({ summary: 'Get cashflow timeline structure' })
    @ApiQuery({ name: 'period', required: false, example: 'this_month' })
    getCashflow(@Query('period') period?: string) {
        return this.analyticsService.getCashflow(period || 'this_month');
    }

    @Get('categories')
    @ApiOperation({ summary: 'Get analytics grouped by categories' })
    @ApiQuery({ name: 'type', enum: TransactionType })
    @ApiQuery({ name: 'period', required: false, example: 'this_month' })
    getCategories(
        @Query('type') type: TransactionType,
        @Query('period') period?: string,
    ) {
        return this.analyticsService.getCategories(type, period || 'this_month');
    }
}
