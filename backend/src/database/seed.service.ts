import { Injectable, OnApplicationBootstrap, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from '../categories/entities/category.entity';
import { TransactionType } from '../common/enums';

@Injectable()
export class SeedService implements OnApplicationBootstrap {
    private readonly logger = new Logger(SeedService.name);

    constructor(
        @InjectRepository(Category)
        private readonly categoryRepository: Repository<Category>,
    ) { }

    async onApplicationBootstrap() {
        await this.seedCategories();
    }

    private async seedCategories() {
        const count = await this.categoryRepository.count();
        if (count > 0) {
            this.logger.log('Categories already seeded.');
            return;
        }

        const defaultCategories = [
            // Income
            { name: 'Sotuv', type: TransactionType.INCOME, isDefault: true },
            { name: 'Mijoz to\'lovi', type: TransactionType.INCOME, isDefault: true },
            { name: 'Xizmat daromadi', type: TransactionType.INCOME, isDefault: true },
            { name: 'Qarz undirish', type: TransactionType.INCOME, isDefault: true },
            { name: 'Boshqa daromad', type: TransactionType.INCOME, isDefault: true },
            // Expense
            { name: 'Logistika', type: TransactionType.EXPENSE, isDefault: true },
            { name: 'Yoqilg\'i', type: TransactionType.EXPENSE, isDefault: true },
            { name: 'Oylik', type: TransactionType.EXPENSE, isDefault: true },
            { name: 'Ijara', type: TransactionType.EXPENSE, isDefault: true },
            { name: 'Marketing', type: TransactionType.EXPENSE, isDefault: true },
            { name: 'Ofis jihozlari', type: TransactionType.EXPENSE, isDefault: true },
            { name: 'Kommunal xizmatlar', type: TransactionType.EXPENSE, isDefault: true },
            { name: 'Internet/Aloqa', type: TransactionType.EXPENSE, isDefault: true },
            { name: 'Soliq', type: TransactionType.EXPENSE, isDefault: true },
            { name: 'Boshqa xarajat', type: TransactionType.EXPENSE, isDefault: true },
        ];

        for (const cat of defaultCategories) {
            const category = this.categoryRepository.create(cat);
            await this.categoryRepository.save(category);
        }

        this.logger.log('Default categories successfully seeded.');
    }
}
