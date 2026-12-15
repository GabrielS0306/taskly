import { Injectable } from '@nestjs/common';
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
}