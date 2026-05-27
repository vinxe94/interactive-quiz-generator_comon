import { Request, Response } from 'express';
import prisma from '../lib/prisma';

const normalizeQuestion = (q: any, index: number) => ({
  type: q.type,
  text: q.text,
  language: q.language || null,
  starterCode: q.starterCode || null,
  options: q.options ?? null,
  correctAnswer: q.correctAnswer,
  explanation: q.explanation || null,
  points: Number(q.points) || 1,
  order: q.order ?? index,
});

export const createQuiz = async (req: any, res: Response) => {
  try {
    const { title, description, course, topic, difficulty, timeLimit, isPublished, questions = [] } = req.body;

    const quiz = await prisma.quiz.create({
      data: {
        title,
        description,
        course: course || 'Programming Languages',
        topic,
        difficulty: difficulty || 'Beginner',
        timeLimit: Number(timeLimit) || 15,
        isPublished: isPublished ?? true,
        creatorId: req.user.id,
        questions: {
          create: questions.map(normalizeQuestion),
        },
      },
      include: { questions: { orderBy: { order: 'asc' } }, creator: { select: { name: true } } },
    });

    res.status(201).json(quiz);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error creating quiz' });
  }
};

export const getQuizzes = async (req: any, res: Response) => {
  try {
    const isAdmin = req.user.role === 'ADMIN';
    const quizzes = await prisma.quiz.findMany({
      where: isAdmin ? undefined : { isPublished: true },
      include: {
        creator: { select: { name: true } },
        _count: { select: { questions: true, attempts: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
    res.json(quizzes);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching quizzes' });
  }
};

export const getQuizById = async (req: Request, res: Response) => {
  try {
    const id = String(req.params.id);
    const quiz = await prisma.quiz.findUnique({
      where: { id },
      include: {
        creator: { select: { name: true } },
        questions: { orderBy: { order: 'asc' } },
      },
    });

    if (!quiz) return res.status(404).json({ message: 'Quiz not found' });
    res.json(quiz);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching quiz' });
  }
};

export const updateQuiz = async (req: Request, res: Response) => {
  try {
    const id = String(req.params.id);
    const { title, description, course, topic, difficulty, timeLimit, isPublished, questions = [] } = req.body;

    await prisma.question.deleteMany({ where: { quizId: id } });

    const quiz = await prisma.quiz.update({
      where: { id },
      data: {
        title,
        description,
        course,
        topic,
        difficulty,
        timeLimit: Number(timeLimit) || 15,
        isPublished: isPublished ?? true,
        questions: {
          create: questions.map(normalizeQuestion),
        },
      },
      include: { questions: { orderBy: { order: 'asc' } } },
    });

    res.json(quiz);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error updating quiz' });
  }
};

export const deleteQuiz = async (req: Request, res: Response) => {
  try {
    await prisma.quiz.delete({ where: { id: String(req.params.id) } });
    res.json({ message: 'Quiz deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting quiz' });
  }
};

export const exportQuiz = async (req: Request, res: Response) => {
  try {
    const quiz = await prisma.quiz.findUnique({
      where: { id: String(req.params.id) },
      include: { questions: { orderBy: { order: 'asc' } }, creator: { select: { name: true } } },
    });
    if (!quiz) return res.status(404).json({ message: 'Quiz not found' });
    res.json({ ...quiz, exportedAt: new Date().toISOString() });
  } catch (error) {
    res.status(500).json({ message: 'Error exporting quiz' });
  }
};

export const importQuiz = async (req: any, res: Response) => {
  try {
    const quizData = req.body;
    const questions = quizData.questions || [];

    const quiz = await prisma.quiz.create({
      data: {
        title: `${quizData.title || 'Imported Quiz'} (Imported)`,
        description: quizData.description,
        course: quizData.course || 'Programming Languages',
        topic: quizData.topic,
        difficulty: quizData.difficulty || 'Beginner',
        timeLimit: Number(quizData.timeLimit) || 15,
        isPublished: quizData.isPublished ?? true,
        creatorId: req.user.id,
        questions: {
          create: questions.map(normalizeQuestion),
        },
      },
      include: { questions: { orderBy: { order: 'asc' } } },
    });

    res.status(201).json(quiz);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error importing quiz' });
  }
};
