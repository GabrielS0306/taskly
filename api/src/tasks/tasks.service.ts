import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import {
  getDayStart,
  getDueRange,
  type DueFilter,
} from '../common/dates.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateTaskDto } from './dto/create-task.dto.js';
import { UpdateTaskDto } from './dto/update-task.dto.js';

@Injectable()
export class TasksService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: string, stageId: string, dto: CreateTaskDto) {
    await this.ensureStageOwned(userId, stageId);
    return this.prisma.task.create({
      data: {
        ...dto,
        dueDate: dto.dueDate ? new Date(dto.dueDate) : undefined,
        stageId,
      },
    });
  }

  async findAllByStage(userId: string, stageId: string) {
    await this.ensureStageOwned(userId, stageId);
    return this.prisma.task.findMany({
      where: { stageId },
      orderBy: { createdAt: 'asc' },
    });
  }

  async findOne(userId: string, id: string) {
    const task = await this.prisma.task.findFirst({
      where: { id, stage: { project: { userId } } },
    });
    if (!task) {
      throw new NotFoundException(`Tarefa ${id} não encontrada`);
    }
    return task;
  }

  async update(userId: string, id: string, dto: UpdateTaskDto) {
    const current = await this.findOne(userId, id);

    let completedAt: Date | null | undefined;
    if (dto.done === true && !current.done) {
      completedAt = new Date();
    } else if (dto.done === false) {
      completedAt = null;
    }

    return this.prisma.task.update({
      where: { id },
      data: {
        ...dto,
        dueDate: dto.dueDate ? new Date(dto.dueDate) : undefined,
        completedAt,
      },
    });
  }

  async remove(userId: string, id: string) {
    await this.findOne(userId, id);
    return this.prisma.task.delete({ where: { id } });
  }

  async findByDue(userId: string, due: DueFilter, today?: string) {
    const start = getDayStart(today);
    if (Number.isNaN(start.getTime())) {
      throw new BadRequestException('Data inválida em "today"');
    }

    const tasks = await this.prisma.task.findMany({
      where: {
        done: false,
        dueDate: getDueRange(due, start),
        stage: { project: { userId } },
      },
      orderBy: [
        { dueDate: 'asc' },
        { priority: 'desc' },
        { createdAt: 'asc' },
      ],
      include: {
        stage: {
          select: {
            title: true,
            project: { select: { id: true, name: true } },
          },
        },
      },
    });

    return tasks.map(({ stage, ...task }) => ({
      ...task,
      stageTitle: stage.title,
      projectId: stage.project.id,
      projectName: stage.project.name,
    }));
  }

  private async ensureStageOwned(userId: string, stageId: string) {
    const stage = await this.prisma.stage.findFirst({
      where: { id: stageId, project: { userId } },
      select: { id: true },
    });
    if (!stage) {
      throw new NotFoundException(`Etapa ${stageId} não encontrada`);
    }
  }
}