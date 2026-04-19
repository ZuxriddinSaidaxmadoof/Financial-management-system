import { IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class ParseTextDto {
    @ApiProperty({ description: 'Raw text or transcribed voice message' })
    @IsString()
    @IsNotEmpty()
    text: string;

    @ApiPropertyOptional({ description: 'Telegram User ID to track context' })
    @IsOptional()
    @IsString()
    telegramUserId?: string;

    @ApiPropertyOptional({ description: 'Previous session context' })
    @IsOptional()
    context?: any;
}

export class LogTransactionDto {
    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    telegramUserId: string;

    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    intent: string;

    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    rawText: string;

    // Additional parsed data can be passed here
    @ApiPropertyOptional()
    @IsOptional()
    payload?: any;
}
