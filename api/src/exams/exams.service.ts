import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ExamsService {
  constructor(private prisma: PrismaService) {}

  async getPublishedExams() {
    return this.prisma.exam.findMany({
      where: { isPublished: true },
      select: {
        id: true,
        title: true,
        description: true,
        duration: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async startExam(examId: string, studentId: string) {
    // Check if exam exists and is published
    const exam = await this.prisma.exam.findFirst({
      where: { id: examId, isPublished: true },
      include: { questions: true },
    });

    if (!exam) {
      throw new Error('Exam not found or not published');
    }

    // Create exam attempt
    const attempt = await this.prisma.studentExamAttempt.create({
      data: {
        studentId,
        examId,
        answers: {},
      },
    });

    return {
      attemptId: attempt.id,
      exam: {
        id: exam.id,
        title: exam.title,
        duration: exam.duration,
        questions: exam.questions.map(q => ({
          id: q.id,
          question: q.question,
          options: q.options,
          points: q.points,
        })),
      },
    };
  }

  async submitExam(examId: string, studentId: string, answers: any) {
    // Find the active attempt
    const attempt = await this.prisma.studentExamAttempt.findFirst({
      where: {
        examId,
        studentId,
        finishedAt: null,
      },
    });

    if (!attempt) {
      throw new Error('No active exam attempt found');
    }

    // Calculate score (simplified)
    const exam = await this.prisma.exam.findUnique({
      where: { id: examId },
      include: { questions: true },
    });

    let score = 0;
    let totalPoints = 0;

    exam.questions.forEach(question => {
      totalPoints += question.points;
      if (answers[question.id] === question.correctAnswer) {
        score += question.points;
      }
    });

    const finalScore = totalPoints > 0 ? (score / totalPoints) * 100 : 0;

    // Update attempt with answers and score
    return this.prisma.studentExamAttempt.update({
      where: { id: attempt.id },
      data: {
        answers,
        score: finalScore,
        finishedAt: new Date(),
      },
    });
  }
}