import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { PetService } from './pet.service';
import { PetController } from './pet.controller';
import { DatabaseModule } from '../database/database.module';

@Module({
  imports: [
    DatabaseModule,
    PassportModule.register({ defaultStrategy: 'jwt' }),
  ],
  controllers: [PetController],
  providers: [PetService],
  exports: [PetService],
})
export class PetModule {}
