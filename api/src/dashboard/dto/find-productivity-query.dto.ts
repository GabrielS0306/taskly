import { IsIn, IsOptional, IsString, MaxLength } from 'class-validator';
import {
    PRODUCTIVITY_PERIODS,
    type ProductivityPeriod,
} from '../../common/productivity.js';

export class FindProductivityQueryDto {
    @IsIn(PRODUCTIVITY_PERIODS)
    period: ProductivityPeriod;

    @IsOptional()
    @IsString()
    @MaxLength(64)
    timezone?: string;
}