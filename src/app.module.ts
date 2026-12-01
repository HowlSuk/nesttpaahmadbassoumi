import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Cour } from './entities/cour.entity.js';
import { Etudiant } from './entities/etudiant.entity.js';
import { CourModule } from './cour/cour.module.js';
import { EtudiantModule } from './etudiant/etudiant.module.js';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'better-sqlite3',
      database: 'database.sqlite',
      entities: [Cour, Etudiant],
      synchronize: true,
    }),
    CourModule,
    EtudiantModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
