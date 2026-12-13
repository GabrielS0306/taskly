import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { CurrentUser } from '../auth/current-user.decorator.js';
import { CreateTaskDto } from './dto/create-task.dto.js';
import { FindTasksQueryDto } from './dto/find-tasks-query.dto.js';
import { UpdateTaskDto } from './dto/update-task.dto.js';
import { TasksService } from './tasks.service.js';

@Controller()
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post('stages/:stageId/tasks')
  create(
    @CurrentUser() userId: string,
    @Param('stageId') stageId: string,
    @Body() dto: CreateTaskDto,
  ) {
    return this.tasksService.create(userId, stageId, dto);
  }

  @Get('stages/:stageId/tasks')
  findAllByStage(
    @CurrentUser() userId: string,
    @Param('stageId') stageId: string,
  ) {
    return this.tasksService.findAllByStage(userId, stageId);
  }

  @Get('tasks')
  findByDue(@CurrentUser() userId: string, @Query() query: FindTasksQueryDto) {
    return this.tasksService.findByDue(userId, query.due, query.today);
  }

  @Get('tasks/:id')
  findOne(@CurrentUser() userId: string, @Param('id') id: string) {
    return this.tasksService.findOne(userId, id);
  }

  @Patch('tasks/:id')
  update(
    @CurrentUser() userId: string,
    @Param('id') id: string,
    @Body() dto: UpdateTaskDto,
  ) {
    return this.tasksService.update(userId, id, dto);
  }

  @Delete('tasks/:id')
  remove(@CurrentUser() userId: string, @Param('id') id: string) {
    return this.tasksService.remove(userId, id);
  }
}