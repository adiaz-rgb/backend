import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { DatabaseModule } from './database/database.module';
import { BreedModule } from './breed/breed.module';
import { OwnerModule } from './owner/owner.module';
import { VeterinarianModule } from './veterinarian/veterinarian.module';
import { PetModule } from './pet/pet.module';
import { AdoptionApplicationModule } from './AdoptionApplication/adoption.module';
import {MedicalRecordModule } from './MedicalRecord/medical.module';

@Module({
  imports: [DatabaseModule, UsersModule, AuthModule, BreedModule, OwnerModule, VeterinarianModule, PetModule, AdoptionApplicationModule, MedicalRecordModule],
})
export class AppModule {}