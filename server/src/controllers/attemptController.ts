import { Request, Response } from 'express';
import prisma from '../lib/prisma';

const clean = (value: unknown) => String(value ?? '').trim().toLowerCase();

const arraysEqual = (a: unknown[], b: unknown[]) => {
  const left = a.map(clean).sort();
  const right = b.map(clean).sort();
  return left.length === right.length && left.every((value, index) => value === right[index]);
};

const scoreAnswer = (question: any, content: unknown) => {
  const correct = question.correctAnswer;

  if (question.type === 'MULTI_SELECT') {
    const userValues = Array.isArray(content) ? content : [];
    const correctValues = Array.isArray(correct) ? correct : [];
    return arraysEqual(userValues, correctValues);
  }

  if (question.type === 'CODE') {
    return clean(content).replace(/\s+/g, ' ') === clean(correct).replace(/\s+/g, ' ');
  }

  return clean(content) === clean(correct);
};

export const startAttempt = async (req: any, res: Response) => {
  try {
    const attempt = await prisma.attempt.create({
      data: {
        quizId: req.body.quizId,
        userId: req.user.id,
      },
    });

    res.status(201).json(attempt);
  } catch (error) {
    res.status(500).json({ message: 'Error starting attempt' });
  }
};

export const submitAttempt = async (req: Request, res: Response) => {
  try {
    const id = String(req.params.id);
    const { answers = [] } = req.body;
    const attempt: any = await prisma.attempt.findUnique({
      where: { id },
      include: { quiz: { include: { questions: true } } },
    });

    if (!attempt) return res.status(404).json({ message: 'Attempt not found' });
    if (attempt.completedAt) return res.status(400).json({ message: 'Attempt already submitted' });

    let totalPoints = 0;
    let earnedPoints = 0;

    const answerData = attempt.quiz.questions.map((question: any) => {
      totalPoints += question.points;
      const userAnswer = answers.find((answer: any) => answer.questionId === question.id);
      const content = userAnswer?.content ?? '';
      const isCorrect = scoreAnswer(question, content);
      const pointsAwarded = isCorrect ? question.points : 0;
      earnedPoints += pointsAwarded;

      return {
        attemptId: id,
        questionId: question.id,
        content,
        isCorrect,
        pointsAwarded,
      };
    });

    const score = totalPoints ? Math.round((earnedPoints / totalPoints) * 100) : 0;

    await prisma.answer.createMany({ data: answerData });
    const updatedAttempt = await prisma.attempt.update({
      where: { id },
      data: {
        score,
        earnedPoints,
        totalPoints,
        completedAt: new Date(),
      },
      include: {
        quiz: { select: { title: true, topic: true } },
        answers: { include: { question: true } },
      },
    });

    res.json(updatedAttempt);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error submitting attempt' });
  }
};

export const getAttempts = async (req: any, res: Response) => {
  try {
    const attempts = await prisma.attempt.findMany({
      where: req.user.role === 'ADMIN' ? undefined : { userId: req.user.id },
      include: {
        user: { select: { name: true, email: true } },
        quiz: { select: { title: true, topic: true, difficulty: true } },
      },
      orderBy: { startedAt: 'desc' },
    });
    res.json(attempts);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching attempts' });
  }
};
