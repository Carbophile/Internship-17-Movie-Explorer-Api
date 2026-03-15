import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class FavoritesService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.favorite.findMany({
      include: {
        movie: {
          include: {
            genres: true,
          },
        },
      },
    });
  }

  create(movieId: number) {
    return this.prisma.favorite.create({
      data: {
        movieId,
      },
    });
  }

  remove(movieId: number) {
    return this.prisma.favorite.delete({
      where: {
        movieId,
      },
    });
  }
}
