"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAdminStats = void 0;
const prisma_1 = __importDefault(require("../lib/prisma"));
const getAdminStats = async (req, res) => {
    try {
        const quizCount = await prisma_1.default.quiz.count();
        const userCount = await prisma_1.default.user.count({ where: { role: 'STUDENT' } });
        const attemptCount = await prisma_1.default.attempt.count({ where: { completedAt: { not: null } } });
        const averageScore = await prisma_1.default.attempt.aggregate({
            _avg: { score: true },
            where: { completedAt: { not: null } }
        });
        const recentAttempts = await prisma_1.default.attempt.findMany({
            take: 10,
            orderBy: { completedAt: 'desc' },
            where: { completedAt: { not: null } },
            include: {
                user: { select: { name: true } },
                quiz: { select: { title: true, topic: true } }
            }
        });
        const quizPerformance = await prisma_1.default.quiz.findMany({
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
            quizPerformance: quizPerformance.map((quiz) => ({
                id: quiz.id,
                title: quiz.title,
                topic: quiz.topic,
                attempts: quiz._count.attempts,
                questions: quiz._count.questions,
                averageScore: quiz.attempts.length
                    ? Math.round(quiz.attempts.reduce((sum, attempt) => sum + (attempt.score || 0), 0) / quiz.attempts.length)
                    : 0,
            })),
        });
    }
    catch (error) {
        res.status(500).json({ message: 'Error fetching admin stats' });
    }
};
exports.getAdminStats = getAdminStats;
//# sourceMappingURL=analyticsController.js.map