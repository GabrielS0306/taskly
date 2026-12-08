import { IsIn, IsOptional, Matches } from 'class-validator';
import { DUE_FILTERS, type DueFilter } from '../../common/dates.js';

export class FindTasksQueryDto {
    @IsIn(DUE_FILTERS)
    due: DueFilter;

    @IsOptional()
    @Matches(/^\d{4}-\d{2}-\d{2}$/, {
        message: 'today deve estar no formato AAAA-MM-DD',
    })

    today?: string;
}