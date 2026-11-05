import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { AdoptionApplicationService } from './adoption.service';
import { AdoptionApplicationController } from './adoption.controller';
import { DatabaseModule } from '../database/database.module';

@Module({
  imports: [
    DatabaseModule,
    PassportModule.register({ defaultStrategy: 'jwt' }),
  ],
  controllers: [AdoptionApplicationController],
  providers: [AdoptionApplicationService],
  exports: [AdoptionApplicationService],
})
export class AdoptionApplicationModule {}
