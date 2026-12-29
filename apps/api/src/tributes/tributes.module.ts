import { Module } from '@nestjs/common';
import { TributesService } from './tributes.service.js';
import { TributesController } from './tributes.controller.js';

@Module({
  controllers: [TributesController],
  providers: [TributesService],
})
export class TributesModule {}
