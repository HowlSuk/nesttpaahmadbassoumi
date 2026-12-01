import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CourController } from './cour.controller.js';
import { CourService } from './cour.service.js';
import { Cour } from '../entities/cour.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Cour])],
  controllers: [CourController],
  providers: [CourService],
  exports: [CourService],
})
export class CourModule {}
