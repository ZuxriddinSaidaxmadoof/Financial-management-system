import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { OverviewService } from './overview.service';

@ApiTags('overview')
@Controller('overview')
export class OverviewController {
    constructor(private readonly overviewService: OverviewService) { }

    @Get()
    @ApiOperation({ summary: 'Get overview metrics' })
    @ApiQuery({ name: 'period', required: false, example: 'this_month' })
    getOverview(@Query('period') period?: string) {
        return this.overviewService.getOverview(period || 'this_month');
    }
}
