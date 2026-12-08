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
import { CreateTaskDto } from './dto/create-task.dto.js';
import { UpdateTaskDto } from './dto/update-task.dto.js';
import { TasksService } from './tasks.service.js';
import { FindTasksQueryDto } from './dto/find-tasks-query.dto.js';

@Controller()
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post('stages/:stageId/tasks')
  create(
    @Param('stageId') stageId: string,
    @Body() createTaskDto: CreateTaskDto,
  ) {
    return this.tasksService.create(stageId, createTaskDto);
  }

  @Get('stages/:stageId/tasks')
  findAllByStage(@Param('stageId') stageId: string) {
    return this.tasksService.findAllByStage(stageId);
  }

  @Get('tasks/:id')
  findOne(@Param('id') id: string) {
    return this.tasksService.findOne(id);
  }

  @Patch('tasks/:id')
  update(@Param('id') id: string, @Body() updateTaskDto: UpdateTaskDto) {
    return this.tasksService.update(id, updateTaskDto);
  }

  @Delete('tasks/:id')
  remove(@Param('id') id: string) {
    return this.tasksService.remove(id);
  }

  @Get('tasks')
  findByDue(@Query() query: FindTasksQueryDto) {
    return this.tasksService.findByDue(query.due, query.today);
  }
}