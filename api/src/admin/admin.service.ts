import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AdminService {
  constructor(private prisma: PrismaService) {}

  async getKpis() {
    const [totalUsers, totalLessons, totalExams, totalSubscriptions] = await Promise.all([
      this.prisma.user.count(),
      this.prisma.lesson.count(),
      this.prisma.exam.count(),
      this.prisma.subscription.count(),
    ]);

    const usersByRole = await this.prisma.user.groupBy({
      by: ['role'],
      _count: true,
    });

    return {
      totalUsers,
      totalLessons,
      totalExams,
      totalSubscriptions,
      usersByRole: usersByRole.reduce((acc, item) => {
        acc[item.role] = item._count;
        return acc;
      }, {}),
    };
  }

  async getAnnouncements() {
    return this.prisma.announcement.findMany({
      where: { isActive: true },
      orderBy: [{ priority: 'desc' }, { createdAt: 'desc' }],
    });
  }

  async createAnnouncement(data: { title: string; content: string; priority?: number }) {
    return this.prisma.announcement.create({
      data: {
        title: data.title,
        content: data.content,
        priority: data.priority || 0,
      },
    });
  }
}