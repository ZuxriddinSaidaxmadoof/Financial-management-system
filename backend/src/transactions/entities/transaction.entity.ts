import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { TransactionType, TransactionSource } from '../../common/enums';
import { Category } from '../../categories/entities/category.entity';
import { User } from '../../users/entities/user.entity';

@Entity('transactions')
export class Transaction {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'decimal', precision: 12, scale: 2 })
    amount: number;

    @Column({ type: 'enum', enum: TransactionType })
    type: TransactionType;

    @Column({ type: 'date' })
    date: Date;

    @Column({ type: 'text', nullable: true })
    note: string;

    @Column({ type: 'enum', enum: TransactionSource })
    source: TransactionSource;

    @ManyToOne(() => Category, (category) => category.transactions, { nullable: false })
    @JoinColumn({ name: 'categoryId' })
    category: Category;

    @Column({ nullable: false })
    categoryId: number;

    @ManyToOne(() => User, (user) => user.transactions, { nullable: true })
    @JoinColumn({ name: 'userId' })
    user: User;

    @Column({ nullable: true })
    userId: number;

    @Column({ type: 'varchar', nullable: true })
    telegramMessageId: string;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}
