import { Controller, Get, Post, Body, Delete, Param, ParseIntPipe } from '@nestjs/common';
import { FavoritesService } from './favorites.service';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('favorites')
@Controller('favorites')
export class FavoritesController {
  constructor(private readonly favoritesService: FavoritesService) {}

  @Get()
  findAll() {
    return this.favoritesService.findAll();
  }

  @Post()
  create(@Body('movieId', ParseIntPipe) movieId: number) {
    return this.favoritesService.create(movieId);
  }

  @Delete(':movieId')
  remove(@Param('movieId', ParseIntPipe) movieId: number) {
    return this.favoritesService.remove(movieId);
  }
}
