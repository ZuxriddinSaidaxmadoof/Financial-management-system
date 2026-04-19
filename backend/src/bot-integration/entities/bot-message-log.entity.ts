import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('bot_message_logs')
export class BotMessageLog {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'varchar', nullable: true })
    telegramUserId: string;

    @Column({ type: 'text' })
    rawText: string;

    @Column({ type: 'varchar' })
    parsedIntent: string;

    @Column({ type: 'jsonb', nullable: true })
    parsedPayload: Record<string, any>;

    @CreateDateColumn()
    createdAt: Date;
}
