import { PartialType } from '@nestjs/mapped-types';
import { IsInt, IsOptional, Min } from 'class-validator';
import { CreateStageDto } from './create-stage.dto.js';

export class UpdateStageDto extends PartialType(CreateStageDto) {
    @IsOptional()
    @IsInt()
    @Min(1)
    order?: number;
}