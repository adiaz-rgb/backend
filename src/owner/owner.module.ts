import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { OwnerService } from './owner.service';
import { OwnerController } from './owner.controller';
import { DatabaseModule } from '../database/database.module';

@Module({
  imports: [
    DatabaseModule,
    PassportModule.register({ defaultStrategy: 'jwt' }),
  ],
  controllers: [OwnerController],
  providers: [OwnerService],
  exports: [OwnerService],
})
export class OwnerModule {}