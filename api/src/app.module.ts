import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { ProjectsModule } from './projects/projects.module.js';
import { StagesModule } from './stages/stages.module.js';

@Module({
  imports: [PrismaModule, ProjectsModule, StagesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
