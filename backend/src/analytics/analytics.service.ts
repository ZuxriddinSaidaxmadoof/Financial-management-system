import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Transaction } from '../transactions/entities/transaction.entity';
import { TransactionType } from '../common/enums';

@Injectable()
export class AnalyticsService {
    constructor(
        @InjectRepository(Transaction)
        private readonly transactionRepository: Repository<Transaction>,
    ) { }

    async getCashflow(period: string) {
        // For MVP, returning a simple structure showing grouped dates
        // Complex queries would group by DAY/WEEK depending on period
        const startOfThisMonth = new Date();
        startOfThisMonth.setDate(1);
        startOfThisMonth.setHours(0, 0, 0, 0);

        const transactions = await this.transactionRepository.createQueryBuilder('t')
            .where('t.date >= :start', { start: startOfThisMonth })
            .orderBy('t.date', 'ASC')
            .getMany();

        const result: Record<string, any> = {};
        for (const t of transactions) {
            const d = new Date(t.date).toISOString().split('T')[0];
            if (!result[d]) result[d] = { income: 0, expense: 0 };
            if (t.type === TransactionType.INCOME) result[d].income += Number(t.amount);
            if (t.type === TransactionType.EXPENSE) result[d].expense += Number(t.amount);
        }

        return Object.keys(result).map(date => ({
            date,
            income: result[date].income,
            expense: result[date].expense,
            net: result[date].income - result[date].expense,
        }));
    }

    async getCategories(type: TransactionType, period: string) {
        const startOfThisMonth = new Date();
        startOfThisMonth.setDate(1);
        startOfThisMonth.setHours(0, 0, 0, 0);

        const transactions = await this.transactionRepository.createQueryBuilder('t')
            .leftJoinAndSelect('t.category', 'category')
            .where('t.type = :type', { type })
            .andWhere('t.date >= :start', { start: startOfThisMonth })
            .getMany();

        const result: Record<string, any> = {};
        for (const t of transactions) {
            const d = t.category.name;
            if (!result[d]) result[d] = { category: d, amount: 0, count: 0 };
            result[d].amount += Number(t.amount);
            result[d].count += 1;
        }

        return Object.values(result).sort((a: any, b: any) => b.amount - a.amount);
    }
}
