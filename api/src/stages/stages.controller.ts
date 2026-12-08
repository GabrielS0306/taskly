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
import { CreateStageDto } from './dto/create-stage.dto.js';
import { FindMilestonesQueryDto } from './dto/find-milestones-query.dto.js';
import { UpdateStageDto } from './dto/update-stage.dto.js';
import { StagesService } from './stages.service.js';

@Controller()
export class StagesController {
  constructor(private readonly stagesService: StagesService) {}

  @Post('projects/:projectId/stages')
  create(
    @Param('projectId') projectId: string,
    @Body() createStageDto: CreateStageDto,
  ) {
    return this.stagesService.create(projectId, createStageDto);
  }

  @Get('projects/:projectId/stages')
  findAllByProject(@Param('projectId') projectId: string) {
    return this.stagesService.findAllByProject(projectId);
  }

  @Get('stages/:id')
  findOne(@Param('id') id: string) {
    return this.stagesService.findOne(id);
  }

  @Get('milestones')
  findMilestones(@Query() query: FindMilestonesQueryDto) {
    return this.stagesService.findMilestones(query.limit);
  }

  @Patch('stages/:id')
  update(@Param('id') id: string, @Body() updateStageDto: UpdateStageDto) {
    return this.stagesService.update(id, updateStageDto);
  }

  @Delete('stages/:id')
  remove(@Param('id') id: string) {
    return this.stagesService.remove(id);
  }
}