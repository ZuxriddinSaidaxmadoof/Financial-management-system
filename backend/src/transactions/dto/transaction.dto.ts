import { IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString, IsDateString, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { TransactionType, TransactionSource } from '../../common/enums';
import { Transform } from 'class-transformer';

export class CreateTransactionDto {
    @ApiProperty()
    @IsNumber()
    @Min(0.01)
    amount: number;

    @ApiProperty({ enum: TransactionType })
    @IsEnum(TransactionType)
    type: TransactionType;

    @ApiProperty()
    @IsDateString()
    date: string; // or Date

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    note?: string;

    @ApiProperty({ enum: TransactionSource })
    @IsEnum(TransactionSource)
    source: TransactionSource;

    @ApiProperty()
    @IsNumber()
    categoryId: number;

    @ApiPropertyOptional()
    @IsOptional()
    @IsNumber()
    userId?: number;
}

export class UpdateTransactionDto {
    @ApiPropertyOptional()
    @IsOptional()
    @IsNumber()
    @Min(0.01)
    amount?: number;

    @ApiPropertyOptional({ enum: TransactionType })
    @IsOptional()
    @IsEnum(TransactionType)
    type?: TransactionType;

    @ApiPropertyOptional()
    @IsOptional()
    @IsDateString()
    date?: string;

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    note?: string;

    @ApiPropertyOptional()
    @IsOptional()
    @IsNumber()
    categoryId?: number;
}

export class FilterTransactionsDto {
    @ApiPropertyOptional({ enum: TransactionType })
    @IsOptional()
    @IsEnum(TransactionType)
    type?: TransactionType;

    @ApiPropertyOptional()
    @IsOptional()
    @Transform(({ value }) => parseInt(value, 10))
    @IsNumber()
    categoryId?: number;

    @ApiPropertyOptional()
    @IsOptional()
    @IsDateString()
    startDate?: string;

    @ApiPropertyOptional()
    @IsOptional()
    @IsDateString()
    endDate?: string;

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    search?: string;
}
