import { BadRequestException, Injectable } from '@nestjs/common';
import {
    buildProductivity,
    getFetchWindow,
    isValidTimeZone,
    type ProductivityPeriod,
} from '../common/productivity.js';
import { progressPercent } from '../common/progress.js';
import type { ProjectStatus } from '../generated/prisma/enums.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class DashboardService {
    constructor(private readonly prisma: PrismaService) {}

    async getSummary(userId: string) {
        const ownTasks = { stage: { project: { userId } } };

        const [projectGroups, totalTasks, completedTasks] = await Promise.all([
            this.prisma.project.groupBy({
                by: ['status'],
                where: { userId, isDefault: false },
                _count: { _all: true },
            }),
            this.prisma.task.count({ where: ownTasks }),
            this.prisma.task.count({ where: { ...ownTasks, done: true } }),
        ]);

        const projectsWith = (status: ProjectStatus) =>
            projectGroups.find((group) => group.status === status)?._count._all ?? 0;

        const planned = projectsWith('PLANNED');
        const inProgress = projectsWith('IN_PROGRESS');
        const completed = projectsWith('COMPLETED');

        return {
            projects: {
                total: planned + inProgress + completed,
                planned,
                inProgress,
                completed,
            },
            tasks: {
                total: totalTasks,
                completed: completedTasks,
                pending: totalTasks - completedTasks,
            },
            progress: progressPercent(totalTasks, completedTasks),
        };
    }

    async getProductivity(
        userId: string,
        period: ProductivityPeriod,
        timeZone: string,
    ) {
        if (!isValidTimeZone(timeZone)) {
            throw new BadRequestException('Fuso horário inválido em "timezone"');
        }

        const now = new Date();
        const window = getFetchWindow(period, timeZone, now);

        const tasks = await this.prisma.task.findMany({
            where: {
                completedAt: { gte: window.start, lt: window.end },
                stage: { project: { userId } },
            },
            select: { completedAt: true },
        });

        const completions = tasks.flatMap((task) =>
            task.completedAt ? [task.completedAt] : [],
        );

        return buildProductivity(completions, period, timeZone, now);
    }
}