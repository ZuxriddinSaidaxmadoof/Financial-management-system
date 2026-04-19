import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, SelectQueryBuilder } from 'typeorm';
import { Transaction } from './entities/transaction.entity';
import { CreateTransactionDto, UpdateTransactionDto, FilterTransactionsDto } from './dto/transaction.dto';
import { CategoriesService } from '../categories/categories.service';
import { User } from '../users/entities/user.entity';

@Injectable()
export class TransactionsService {
    constructor(
        @InjectRepository(Transaction)
        private readonly transactionRepository: Repository<Transaction>,
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
        private readonly categoriesService: CategoriesService,
    ) { }

    async create(createTransactionDto: CreateTransactionDto): Promise<Transaction> {
        // Basic validation that category exists
        await this.categoriesService.findOne(createTransactionDto.categoryId);

        const transaction = this.transactionRepository.create(createTransactionDto);
        return this.transactionRepository.save(transaction);
    }

    async findAll(filters: FilterTransactionsDto): Promise<Transaction[]> {
        const query = this.transactionRepository.createQueryBuilder('transaction')
            .leftJoinAndSelect('transaction.category', 'category')
            .leftJoinAndSelect('transaction.user', 'user')
            .orderBy('transaction.date', 'DESC')
            .addOrderBy('transaction.createdAt', 'DESC');

        if (filters.type) {
            query.andWhere('transaction.type = :type', { type: filters.type });
        }
        if (filters.categoryId) {
            query.andWhere('transaction.categoryId = :categoryId', { categoryId: filters.categoryId });
        }
        if (filters.startDate) {
            query.andWhere('transaction.date >= :startDate', { startDate: filters.startDate });
        }
        if (filters.endDate) {
            query.andWhere('transaction.date <= :endDate', { endDate: filters.endDate });
        }
        if (filters.search) {
            query.andWhere('transaction.note ILIKE :search', { search: `%${filters.search}%` });
        }

        return query.getMany();
    }

    async findOne(id: number): Promise<Transaction> {
        const transaction = await this.transactionRepository.findOne({
            where: { id },
            relations: ['category', 'user'],
        });
        if (!transaction) {
            throw new NotFoundException(`Transaction with ID ${id} not found`);
        }
        return transaction;
    }

    async update(id: number, updateTransactionDto: UpdateTransactionDto): Promise<Transaction> {
        const transaction = await this.findOne(id);

        if (updateTransactionDto.categoryId) {
            await this.categoriesService.findOne(updateTransactionDto.categoryId);
        }

        Object.assign(transaction, updateTransactionDto);
        return this.transactionRepository.save(transaction);
    }

    async remove(id: number): Promise<void> {
        const transaction = await this.findOne(id);
        await this.transactionRepository.remove(transaction);
    }

    async deleteLastByTelegramId(telegramId: string): Promise<{ deleted: boolean, message: string }> {
        const user = await this.userRepository.findOne({ where: { telegramId } });
        if (!user) {
            throw new NotFoundException(`User with telegramId ${telegramId} not found`);
        }

        const lastTransaction = await this.transactionRepository.findOne({
            where: { userId: user.id },
            order: { createdAt: 'DESC' },
        });

        if (!lastTransaction) {
            return { deleted: false, message: 'No transactions found for this user.' };
        }

        await this.transactionRepository.remove(lastTransaction);
        return { deleted: true, message: 'Last transaction successfully deleted.' };
    }
}
