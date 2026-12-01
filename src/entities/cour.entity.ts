import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToMany, JoinTable } from 'typeorm';
import { Etudiant } from './etudiant.entity.js';

@Entity('cours')
export class Cour {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  titre: string;

  @Column({ nullable: true })
  description: string;

  @Column()
  enseignant: string;

  @ManyToMany(() => Etudiant)
  @JoinTable()
  etudiants: Etudiant[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
