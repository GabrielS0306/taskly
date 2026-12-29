import { Type } from 'class-transformer';
import { IsInt, IsOptional, Matches, Max, Min } from 'class-validator';
import { DATE_KEY_PATTERN } from '../../common/dates.js';

export class FindMilestonesQueryDto {
    @IsOptional()
    @Type(() => Number)
    @IsInt()
    @Min(1)
    @Max(20)
    limit: number = 5;

    @IsOptional()
    @Matches(DATE_KEY_PATTERN, {
        message: 'today deve estar no formato AAAA-MM-DD',
    })
    today?: string;
}