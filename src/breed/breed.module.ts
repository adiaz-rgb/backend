import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { BreedService } from './breed.service';
import { BreedController } from './breed.controller';
import { DatabaseModule } from '../database/database.module';

@Module({
  imports: [
    DatabaseModule,
    PassportModule.register({ defaultStrategy: 'jwt' }),
  ],
  controllers: [BreedController],
  providers: [BreedService],
  exports: [BreedService],
})
export class BreedModule {}