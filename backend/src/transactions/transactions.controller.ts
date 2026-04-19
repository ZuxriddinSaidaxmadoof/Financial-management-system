import { Controller, Get, Post, Body, Patch, Param, Delete, Query, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { TransactionsService } from './transactions.service';
import { CreateTransactionDto, UpdateTransactionDto, FilterTransactionsDto } from './dto/transaction.dto';

@ApiTags('transactions')
@Controller('transactions')
export class TransactionsController {
    constructor(private readonly transactionsService: TransactionsService) { }

    @Post()
    @ApiOperation({ summary: 'Create a new transaction' })
    create(@Body() createTransactionDto: CreateTransactionDto) {
        return this.transactionsService.create(createTransactionDto);
    }

    @Get()
    @ApiOperation({ summary: 'Get transactions with filters' })
    findAll(@Query() filters: FilterTransactionsDto) {
        return this.transactionsService.findAll(filters);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get a transaction by ID' })
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.transactionsService.findOne(id);
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Update a transaction' })
    update(@Param('id', ParseIntPipe) id: number, @Body() updateTransactionDto: UpdateTransactionDto) {
        return this.transactionsService.update(id, updateTransactionDto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete a transaction' })
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.transactionsService.remove(id);
    }

    @Delete('latest/by-telegram/:telegramId')
    @ApiOperation({ summary: 'Delete the last transaction made by a telegram user' })
    deleteLastByTelegram(@Param('telegramId') telegramId: string) {
        return this.transactionsService.deleteLastByTelegramId(telegramId);
    }
}
