import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { withProjectProgress } from '../common/progress.js';
import { ProjectStatus } from '../generated/prisma/enums.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateProjectDto } from './dto/create-project.dto.js';
import { UpdateProjectDto } from './dto/update-project.dto.js';

const INCLUDE_TASKS = {
  stages: { select: { tasks: { select: { done: true } } } },
} as const;

@Injectable()
export class ProjectsService {
  constructor(private readonly prisma: PrismaService) {}

  create(userId: string, dto: CreateProjectDto) {
    return this.prisma.project.create({
      data: {
        ...dto,
        deadline: dto.deadline ? new Date(dto.deadline) : undefined,
        userId,
      },
    });
  }

  async findAll(userId: string, status?: ProjectStatus) {
    const projects = await this.prisma.project.findMany({
      where: { userId, status },
      orderBy: { createdAt: 'desc' },
      include: INCLUDE_TASKS,
    });
    return projects.map(withProjectProgress);
  }

  async findOne(userId: string, id: string) {
    const project = await this.prisma.project.findFirst({
      where: { id, userId },
      include: INCLUDE_TASKS,
    });
    if (!project) {
      throw new NotFoundException(`Projeto ${id} não encontrado`);
    }
    return withProjectProgress(project);
  }

  async update(userId: string, id: string, dto: UpdateProjectDto) {
    await this.ensureOwned(userId, id);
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

  async remove(userId: string, id: string) {
    const project = await this.prisma.project.findFirst({
      where: { id, userId },
      select: { isDefault: true },
    });
    if (!project) {
      throw new NotFoundException(`Projeto ${id} não encontrado`);
    }
    if (project.isDefault) {
      throw new ForbiddenException('O projeto "Avulsas" não pode ser apagado');
    }
    return this.prisma.project.delete({ where: { id } });
  }

  private async ensureOwned(userId: string, id: string) {
    const project = await this.prisma.project.findFirst({
      where: { id, userId },
      select: { id: true },
    });
    if (!project) {
      throw new NotFoundException(`Projeto ${id} não encontrado`);
    }
  }
}