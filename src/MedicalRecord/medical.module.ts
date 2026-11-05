import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { MedicalRecordService } from './medical.service';
import { MedicalRecordController } from './medical.controller';
import { DatabaseModule } from '../database/database.module';

@Module({
  imports: [
    DatabaseModule,
    PassportModule.register({ defaultStrategy: 'jwt' }),
  ],
  controllers: [MedicalRecordController],
  providers: [MedicalRecordService],
  exports: [MedicalRecordService],
})
export class MedicalRecordModule {}
