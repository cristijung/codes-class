import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { TributesService } from './tributes.service.js';
import { CreateTributeDto } from './dto/create-tribute.dto.js';
import { UpdateTributeDto } from './dto/update-tribute.dto.js';


@Controller('tributes')
export class TributesController {
  constructor(private readonly tributesService: TributesService) {}

  @Post()
  create(@Body() createTributeDto: CreateTributeDto) {
    return this.tributesService.create(createTributeDto);
  }

  @Get()
  findAll() {
    return this.tributesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.tributesService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateTributeDto: UpdateTributeDto) {
    return this.tributesService.update(id, updateTributeDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.tributesService.remove(id);
  }
}
