import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ParserService } from './parser.service';

@Module({
    imports: [ConfigModule],
    providers: [ParserService],
    exports: [ParserService],
})
export class ParserModule { }
