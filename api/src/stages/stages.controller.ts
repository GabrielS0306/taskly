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
import { CreateStageDto } from './dto/create-stage.dto.js';
import { FindMilestonesQueryDto } from './dto/find-milestones-query.dto.js';
import { UpdateStageDto } from './dto/update-stage.dto.js';
import { StagesService } from './stages.service.js';

@Controller()
export class StagesController {
  constructor(private readonly stagesService: StagesService) {}

  @Post('projects/:projectId/stages')
  create(
    @CurrentUser() userId: string,
    @Param('projectId') projectId: string,
    @Body() dto: CreateStageDto,
  ) {
    return this.stagesService.create(userId, projectId, dto);
  }

  @Get('projects/:projectId/stages')
  findAllByProject(
    @CurrentUser() userId: string,
    @Param('projectId') projectId: string,
  ) {
    return this.stagesService.findAllByProject(userId, projectId);
  }

  @Get('milestones')
  findMilestones(
    @CurrentUser() userId: string,
    @Query() query: FindMilestonesQueryDto,
  ) {
    return this.stagesService.findMilestones(userId, query.limit, query.today);
  }

  @Get('stages/:id')
  findOne(@CurrentUser() userId: string, @Param('id') id: string) {
    return this.stagesService.findOne(userId, id);
  }

  @Patch('stages/:id')
  update(
    @CurrentUser() userId: string,
    @Param('id') id: string,
    @Body() dto: UpdateStageDto,
  ) {
    return this.stagesService.update(userId, id, dto);
  }

  @Delete('stages/:id')
  remove(@CurrentUser() userId: string, @Param('id') id: string) {
    return this.stagesService.remove(userId, id);
  }
}