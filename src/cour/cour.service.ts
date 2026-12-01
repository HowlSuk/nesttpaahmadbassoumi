import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cour } from '../entities/cour.entity.js';
import { CreateCourDto } from './dto/create-cour.dto.js';
import { UpdateCourDto } from './dto/update-cour.dto.js';

@Injectable()
export class CourService {
  constructor(
    @InjectRepository(Cour)
    private readonly courRepository: Repository<Cour>,
  ) {}

  findAll(): Promise<Cour[]> {
    return this.courRepository.find();
  }

  findOne(id: string): Promise<Cour | null> {
    return this.courRepository.findOneBy({ id });
  }

  create(createCourDto: CreateCourDto): Promise<Cour> {
    const cour = this.courRepository.create(createCourDto);
    return this.courRepository.save(cour);
  }

  async update(id: string, updateCourDto: UpdateCourDto): Promise<Cour> {
    const cour = await this.courRepository.preload({ id, ...updateCourDto });
    if (!cour) {
      throw new NotFoundException(`Cour with ID ${id} not found`);
    }
    return this.courRepository.save(cour);
  }

  async remove(id: string): Promise<void> {
    const result = await this.courRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Cour with ID ${id} not found`);
    }
  }
}
