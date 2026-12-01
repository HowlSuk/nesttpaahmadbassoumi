import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CourService } from './cour.service.js';
import { CreateCourDto } from './dto/create-cour.dto.js';
import { UpdateCourDto } from './dto/update-cour.dto.js';
import { Cour } from '../entities/cour.entity.js';

@Controller('cours')
export class CourController {
  constructor(private readonly courService: CourService) {}

  @Post()
  create(@Body() createCourDto: CreateCourDto): Promise<Cour> {
    return this.courService.create(createCourDto);
  }

  @Get()
  findAll(): Promise<Cour[]> {
    return this.courService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<Cour | null> {
    return this.courService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCourDto: UpdateCourDto): Promise<Cour> {
    return this.courService.update(id, updateCourDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string): Promise<void> {
    return this.courService.remove(id);
  }
}
