import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Etudiant } from '../entities/etudiant.entity.js';
import { CreateEtudiantDto } from './dto/create-etudiant.dto.js';
import { UpdateEtudiantDto } from './dto/update-etudiant.dto.js';

@Injectable()
export class EtudiantService {
  constructor(
    @InjectRepository(Etudiant)
    private readonly etudiantRepository: Repository<Etudiant>,
  ) {}

  findAll(): Promise<Etudiant[]> {
    return this.etudiantRepository.find();
  }

  findOne(id: string): Promise<Etudiant | null> {
    return this.etudiantRepository.findOneBy({ id });
  }

  create(createEtudiantDto: CreateEtudiantDto): Promise<Etudiant> {
    const etudiant = this.etudiantRepository.create(createEtudiantDto);
    return this.etudiantRepository.save(etudiant);
  }

  async update(id: string, updateEtudiantDto: UpdateEtudiantDto): Promise<Etudiant> {
    const etudiant = await this.etudiantRepository.preload({ id, ...updateEtudiantDto });
    if (!etudiant) {
      throw new NotFoundException(`Etudiant with ID ${id} not found`);
    }
    return this.etudiantRepository.save(etudiant);
  }

  async remove(id: string): Promise<void> {
    const result = await this.etudiantRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Etudiant with ID ${id} not found`);
    }
  }
}
