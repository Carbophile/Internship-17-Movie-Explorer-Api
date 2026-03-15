import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMovieDto } from './dto/create-movie.dto';

@Injectable()
export class MoviesService {
  constructor(private prisma: PrismaService) {}

  async findAll(search?: string, sort?: string, genre?: string) {
    const where: any = {};

    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ];
    }

    if (genre) {
      where.genres = {
        some: {
          name: genre,
        },
      };
    }

    const orderBy: any = {};
    if (sort) {
      if (sort === 'rating') {
        orderBy.rating = 'desc';
      } else if (sort === 'year') {
        orderBy.year = 'desc';
      }
    }

    return this.prisma.movie.findMany({
      where,
      orderBy,
      include: {
        genres: true,
      },
    });
  }

  async findOne(id: number) {
    return this.prisma.movie.findUnique({
      where: { id },
      include: {
        genres: true,
      },
    });
  }

  async create(createMovieDto: CreateMovieDto) {
    const { genres, ...data } = createMovieDto;
    return this.prisma.movie.create({
      data: {
        ...data,
        genres: {
          connectOrCreate: genres.map((g) => ({
            where: { name: g },
            create: { name: g },
          })),
        },
      },
    });
  }

  async remove(id: number) {
    return this.prisma.movie.delete({
      where: { id },
    });
  }
}
