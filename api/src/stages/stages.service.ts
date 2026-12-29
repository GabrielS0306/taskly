import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { getDayStart, isOverdue } from '../common/dates.js';
import { calculateProgress, withStageProgress } from '../common/progress.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateStageDto } from './dto/create-stage.dto.js';
import { UpdateStageDto } from './dto/update-stage.dto.js';

@Injectable()
export class StagesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: string, projectId: string, dto: CreateStageDto) {
    await this.ensureProjectOwned(userId, projectId);

    const last = await this.prisma.stage.findFirst({
      where: { projectId },
      orderBy: { order: 'desc' },
      select: { order: true },
    });

    return this.prisma.stage.create({
      data: {
        title: dto.title,
        dueDate: dto.dueDate ? new Date(dto.dueDate) : undefined,
        order: (last?.order ?? 0) + 1,
        projectId,
      },
    });
  }

  async findAllByProject(userId: string, projectId: string) {
    await this.ensureProjectOwned(userId, projectId);
    const stages = await this.prisma.stage.findMany({
      where: { projectId },
      orderBy: { order: 'asc' },
      include: { tasks: { select: { done: true } } },
    });
    return stages.map(withStageProgress);
  }

  async findOne(userId: string, id: string) {
    const stage = await this.prisma.stage.findFirst({
      where: { id, project: { userId } },
    });
    if (!stage) {
      throw new NotFoundException(`Etapa ${id} não encontrada`);
    }
    return stage;
  }

  async update(userId: string, id: string, dto: UpdateStageDto) {
    await this.findOne(userId, id);
    return this.prisma.stage.update({
      where: { id },
      data: {
        ...dto,
        dueDate: dto.dueDate ? new Date(dto.dueDate) : undefined,
      },
    });
  }

  async remove(userId: string, id: string) {
    await this.findOne(userId, id);
    return this.prisma.stage.delete({ where: { id } });
  }

  async findMilestones(userId: string, limit: number, today?: string) {
    const dayStart = getDayStart(today);

    if (Number.isNaN(dayStart.getTime())) {
      throw new BadRequestException('Data inválida em "today"');
    }

    const stages = await this.prisma.stage.findMany({
      where: {
        project: { userId },
        dueDate: { not: null },
        OR: [{ tasks: { none: {} } }, { tasks: { some: { done: false } } }],
      },
      orderBy: { dueDate: 'asc' },
      take: limit,
      include: {
        project: { select: { id: true, name: true } },
        tasks: { select: { done: true } },
      },
    });

    return stages.map((stage) => ({
      id: stage.id,
      title: stage.title,
      dueDate: stage.dueDate,
      projectId: stage.project.id,
      projectName: stage.project.name,
      progress: calculateProgress(stage.tasks).progress,
      overdue: isOverdue(stage.dueDate, dayStart),
    }));
  }

  private async ensureProjectOwned(userId: string, projectId: string) {
    const project = await this.prisma.project.findFirst({
      where: { id: projectId, userId },
      select: { id: true },
    });
    if (!project) {
      throw new NotFoundException(`Projeto ${projectId} não encontrado`);
    }
  }
}