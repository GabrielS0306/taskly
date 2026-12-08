import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateTaskDto } from './dto/create-task.dto.js';
import { UpdateTaskDto } from './dto/update-task.dto.js';
import { getDayStart, getDueRange, DueFilter } from '../common/dates.js';

@Injectable()
export class TasksService {
  constructor(private readonly prisma: PrismaService) {}

  async create(stageId: string, dto: CreateTaskDto) {
    await this.ensureStageExists(stageId);
    return this.prisma.task.create({
      data: {
        ...dto,
        dueDate: dto.dueDate ? new Date(dto.dueDate) : undefined,
        stageId,
      },
    });
  }

  async findAllByStage(stageId: string) {
    await this.ensureStageExists(stageId);
    return this.prisma.task.findMany({
      where: { stageId },
      orderBy: { createdAt: 'asc' },
    });
  }

  async findOne(id: string) {
    const task = await this.prisma.task.findUnique({ where: { id } });
    if (!task) {
      throw new NotFoundException(`Tarefa ${id} não encontrada`);
    }
    return task;
  }

  async update(id: string, dto: UpdateTaskDto) {
    await this.findOne(id);
    return this.prisma.task.update({
      where: { id },
      data: {
        ...dto,
        dueDate: dto.dueDate ? new Date(dto.dueDate) : undefined,
      },
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.task.delete({ where: { id } });
  }

  private async ensureStageExists(stageId: string) {
    const stage = await this.prisma.stage.findUnique({
      where: { id: stageId },
      select: { id: true },
    });
    if (!stage) {
      throw new NotFoundException(`Etapa ${stageId} não encontrada`);
    }
  }

  async findByDue(due: DueFilter, today?: string) {
    const start = getDayStart(today);
    
    if (Number.isNaN(start.getTime())) {
      throw new BadRequestException('Data inválida em "today"');
    }

    const tasks = await this.prisma.task.findMany({
      where: {
        done: false,
        dueDate: getDueRange(due, start),
      },
      orderBy: [{ dueDate: 'asc' }, { priority: 'desc' }, { createdAt: 'asc' }],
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
}