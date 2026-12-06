import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateStageDto } from './dto/create-stage.dto.js';
import { UpdateStageDto } from './dto/update-stage.dto.js';

@Injectable()
export class StagesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(projectId: string, dto: CreateStageDto) {
    await this.ensureProjectExists(projectId);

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

  async findAllByProject(projectId: string) {
    await this.ensureProjectExists(projectId);
    return this.prisma.stage.findMany({
      where: { projectId },
      orderBy: { order: 'asc' },
    });
  }

  async findOne(id: string) {
    const stage = await this.prisma.stage.findUnique({ where: { id } });
    if (!stage) {
      throw new NotFoundException(`Etapa ${id} não encontrada`);
    }
    return stage;
  }

  async update(id: string, dto: UpdateStageDto) {
    await this.findOne(id);
    return this.prisma.stage.update({
      where: { id },
      data: {
        ...dto,
        dueDate: dto.dueDate ? new Date(dto.dueDate) : undefined,
      },
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.stage.delete({ where: { id } });
  }

  private async ensureProjectExists(projectId: string) {
    const project = await this.prisma.project.findUnique({
      where: { id: projectId },
      select: { id: true },
    });
    if (!project) {
      throw new NotFoundException(`Projeto ${projectId} não encontrado`);
    }
  }
}