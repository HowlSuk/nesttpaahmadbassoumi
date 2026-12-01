import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { EtudiantService } from './etudiant.service.js';
import { CreateEtudiantDto } from './dto/create-etudiant.dto.js';
import { UpdateEtudiantDto } from './dto/update-etudiant.dto.js';
import { Etudiant } from '../entities/etudiant.entity.js';

@Controller('etudiants')
export class EtudiantController {
  constructor(private readonly etudiantService: EtudiantService) {}

  @Post()
  create(@Body() createEtudiantDto: CreateEtudiantDto): Promise<Etudiant> {
    return this.etudiantService.create(createEtudiantDto);
  }

  @Get()
  findAll(): Promise<Etudiant[]> {
    return this.etudiantService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<Etudiant | null> {
    return this.etudiantService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateEtudiantDto: UpdateEtudiantDto): Promise<Etudiant> {
    return this.etudiantService.update(id, updateEtudiantDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string): Promise<void> {
    return this.etudiantService.remove(id);
  }
}
