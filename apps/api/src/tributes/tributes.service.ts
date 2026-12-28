import { Injectable } from '@nestjs/common';
import { CreateTributeDto } from './dto/create-tribute.dto';
import { UpdateTributeDto } from './dto/update-tribute.dto';

@Injectable()
export class TributesService {
  create(createTributeDto: CreateTributeDto) {
    return 'This action adds a new tribute';
  }

  findAll() {
    return `This action returns all tributes`;
  }

  findOne(id: number) {
    return `This action returns a #${id} tribute`;
  }

  update(id: number, updateTributeDto: UpdateTributeDto) {
    return `This action updates a #${id} tribute`;
  }

  remove(id: number) {
    return `This action removes a #${id} tribute`;
  }
}
