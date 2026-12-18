import { Controller, Get, Query } from '@nestjs/common';
import { CurrentUser } from '../auth/current-user.decorator.js';
import { DashboardService } from './dashboard.service.js';
import { FindProductivityQueryDto } from './dto/find-productivity-query.dto.js';

@Controller('dashboard')
export class DashboardController {
    constructor(private readonly dashboardService: DashboardService) {}

    @Get('summary')
    getSummary(@CurrentUser() userId: string) {
        return this.dashboardService.getSummary(userId);
    }

    @Get('productivity')
    getProductivity(
        @CurrentUser() userId: string,
        @Query() query: FindProductivityQueryDto,
    ) {
        return this.dashboardService.getProductivity(
            userId,
            query.period,
            query.timezone ?? 'UTC',
        );
    }
}