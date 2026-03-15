import { Controller, Get, Post, Body } from '@nestjs/common';
import { GenresService } from './genres.service';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('genres')
@Controller('genres')
export class GenresController {
  constructor(private readonly genresService: GenresService) {}

  @Get()
  findAll() {
    return this.genresService.findAll();
  }

  @Post()
  create(@Body('name') name: string) {
    return this.genresService.create(name);
  }
}
