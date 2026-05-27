import { Request, Response } from 'express';
import prisma from '../lib/prisma';

export const getAdminStats = async (req: Request, res: Response) => {
  try {
    const quizCount = await prisma.quiz.count();
    const userCount = await prisma.user.count({ where: { role: 'STUDENT' } });
    const attemptCount = await prisma.attempt.count({ where: { completedAt: { not: null } } });
    
    const averageScore = await prisma.attempt.aggregate({
      _avg: { score: true },
      where: { completedAt: { not: null } }
    });

    const recentAttempts = await prisma.attempt.findMany({
      take: 10,
      orderBy: { completedAt: 'desc' },
      where: { completedAt: { not: null } },
      include: {
        user: { select: { name: true } },
        quiz: { select: { title: true, topic: true } }
      }
    });

    const quizPerformance = await prisma.quiz.findMany({
      include: {
        _count: { select: { attempts: true, questions: true } },
        attempts: {
          where: { completedAt: { not: null } },
          select: { score: true },
        },
      },
      orderBy: { createdAt: 'desc' },
      take: 8,
    });

    res.json({
      quizCount,
      userCount,
      attemptCount,
      averageScore: averageScore._avg.score || 0,
      recentAttempts,
      quizPerformance: quizPerformance.map((quiz: any) => ({
        id: quiz.id,
        title: quiz.title,
        topic: quiz.topic,
        attempts: quiz._count.attempts,
        questions: quiz._count.questions,
        averageScore: quiz.attempts.length
          ? Math.round(quiz.attempts.reduce((sum: number, attempt: any) => sum + (attempt.score || 0), 0) / quiz.attempts.length)
          : 0,
      })),
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching admin stats' });
  }
};
