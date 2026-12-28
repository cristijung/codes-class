import { Module } from '@nestjs/common';
import { TributesService } from './tributes.service';
import { TributesController } from './tributes.controller';

@Module({
  controllers: [TributesController],
  providers: [TributesService],
})
export class TributesModule {}
