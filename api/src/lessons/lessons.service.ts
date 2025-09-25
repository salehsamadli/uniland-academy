import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class LessonsService {
  constructor(private prisma: PrismaService) {}

  async getPublishedLessons(page: number, limit: number) {
    const skip = (page - 1) * limit;
    
    const [lessons, total] = await Promise.all([
      this.prisma.lesson.findMany({
        where: { isPublished: true },
        include: {
          teacher: {
            select: {
              name: true,
              surname: true,
            },
          },
        },
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.lesson.count({
        where: { isPublished: true },
      }),
    ]);

    return {
      lessons,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }
}