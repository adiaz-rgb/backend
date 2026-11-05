import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { VeterinarianService } from './veterinarian.service';
import { VeterinarianController } from './veterinarian.controller';
import { DatabaseModule } from '../database/database.module';

@Module({
  imports: [
    DatabaseModule,
    PassportModule.register({ defaultStrategy: 'jwt' }),
  ],
  controllers: [VeterinarianController],
  providers: [VeterinarianService],
  exports: [VeterinarianService],
})
export class VeterinarianModule {}
