import { Injectable, NotFoundException } from '@nestjs/common';
import { ProjectStatus } from '../generated/prisma/enums.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateProjectDto } from './dto/create-project.dto.js';
import { UpdateProjectDto } from './dto/update-project.dto.js';
import { withProjectProgress } from '../common/progress.js';

const INCLUDE_TASKS = {
  stages: { select: { tasks: { select: { done: true } } } },
} as const;

@Injectable()
export class ProjectsService {
  constructor(private readonly prisma: PrismaService) {}

  create(dto: CreateProjectDto) {
    return this.prisma.project.create({
      data: {
        ...dto,
        deadline: dto.deadline ? new Date(dto.deadline) : undefined,
      },
    });
  }

  async findAll(status?: ProjectStatus) {
    const projects = await this.prisma.project.findMany({
      where: status ? { status } : undefined,
      orderBy: { createdAt: 'desc' },
      include: INCLUDE_TASKS,
    });

    return projects.map(withProjectProgress);
  }

  async findOne(id: string) {
    const project = await this.prisma.project.findUnique({
      where: { id },
      include: INCLUDE_TASKS,
    });

    if (!project) {
      throw new NotFoundException(`Projeto ${id} não encontrado`);
    }

    return withProjectProgress(project);
  }

  async update(id: string, dto: UpdateProjectDto) {
    await this.ensureExists(id);

    const project = await this.prisma.project.update({
      where: { id },
      data: {
        ...dto,
        deadline: dto.deadline ? new Date(dto.deadline) : undefined,
      },

      include: INCLUDE_TASKS,
    });

    return withProjectProgress(project);
  }

  async remove(id: string) {
    await this.ensureExists(id);

    return this.prisma.project.delete({ where: { id } });
  }

  private async ensureExists(id: string) {
    const project = await this.prisma.project.findUnique({
      where: { id },
      select: { id: true },
    });

    if (!project) {
      throw new NotFoundException(`Projeto ${id} não encontrado`);
    }
  }
}
