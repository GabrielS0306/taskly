import { IsIn, IsOptional, Matches } from 'class-validator';
import {
    DATE_KEY_PATTERN,
    DUE_FILTERS,
    type DueFilter,
} from '../../common/dates.js';

export class FindTasksQueryDto {
    @IsIn(DUE_FILTERS)
    due: DueFilter;

    @IsOptional()
    @Matches(DATE_KEY_PATTERN, {
        message: 'today deve estar no formato AAAA-MM-DD',
    })
    today?: string;
}