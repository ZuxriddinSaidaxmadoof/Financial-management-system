import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Transaction } from '../transactions/entities/transaction.entity';
import { TransactionType } from '../common/enums';

@Injectable()
export class OverviewService {
    constructor(
        @InjectRepository(Transaction)
        private readonly transactionRepository: Repository<Transaction>,
    ) { }

    async getOverview(period: string) {
        // Basic logic for current month and previous month
        // We would use actual date functions for sophisticated period handling
        const startOfThisMonth = new Date();
        startOfThisMonth.setDate(1);
        startOfThisMonth.setHours(0, 0, 0, 0);

        const startOfLastMonth = new Date(startOfThisMonth);
        startOfLastMonth.setMonth(startOfLastMonth.getMonth() - 1);

        const currentTransactions = await this.transactionRepository.createQueryBuilder('t')
            .where('t.date >= :start', { start: startOfThisMonth })
            .getMany();

        const previousTransactions = await this.transactionRepository.createQueryBuilder('t')
            .where('t.date >= :start AND t.date < :end', { start: startOfLastMonth, end: startOfThisMonth })
            .getMany();

        const totalIncome = currentTransactions.filter(t => t.type === TransactionType.INCOME).reduce((sum, t) => sum + Number(t.amount), 0);
        const totalExpenses = currentTransactions.filter(t => t.type === TransactionType.EXPENSE).reduce((sum, t) => sum + Number(t.amount), 0);

        const prevIncome = previousTransactions.filter(t => t.type === TransactionType.INCOME).reduce((sum, t) => sum + Number(t.amount), 0);
        const prevExpenses = previousTransactions.filter(t => t.type === TransactionType.EXPENSE).reduce((sum, t) => sum + Number(t.amount), 0);

        const recentTransactions = await this.transactionRepository.find({
            order: { date: 'DESC', createdAt: 'DESC' },
            take: 10,
            relations: ['category']
        });

        return {
            totalIncome,
            totalExpenses,
            net: totalIncome - totalExpenses,
            previousPeriodIncome: prevIncome,
            previousPeriodExpenses: prevExpenses,
            previousPeriodNet: prevIncome - prevExpenses,
            recentTransactions,
        };
    }
}
