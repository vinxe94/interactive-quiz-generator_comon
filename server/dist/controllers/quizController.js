"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.importQuiz = exports.exportQuiz = exports.deleteQuiz = exports.updateQuiz = exports.getQuizById = exports.getQuizzes = exports.createQuiz = void 0;
const prisma_1 = __importDefault(require("../lib/prisma"));
const normalizeQuestion = (q, index) => ({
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
const createQuiz = async (req, res) => {
    try {
        const { title, description, course, topic, difficulty, timeLimit, isPublished, questions = [] } = req.body;
        const quiz = await prisma_1.default.quiz.create({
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
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error creating quiz' });
    }
};
exports.createQuiz = createQuiz;
const getQuizzes = async (req, res) => {
    try {
        const isAdmin = req.user.role === 'ADMIN';
        const quizzes = await prisma_1.default.quiz.findMany({
            where: isAdmin ? undefined : { isPublished: true },
            include: {
                creator: { select: { name: true } },
                _count: { select: { questions: true, attempts: true } },
            },
            orderBy: { createdAt: 'desc' },
        });
        res.json(quizzes);
    }
    catch (error) {
        res.status(500).json({ message: 'Error fetching quizzes' });
    }
};
exports.getQuizzes = getQuizzes;
const getQuizById = async (req, res) => {
    try {
        const id = String(req.params.id);
        const quiz = await prisma_1.default.quiz.findUnique({
            where: { id },
            include: {
                creator: { select: { name: true } },
                questions: { orderBy: { order: 'asc' } },
            },
        });
        if (!quiz)
            return res.status(404).json({ message: 'Quiz not found' });
        res.json(quiz);
    }
    catch (error) {
        res.status(500).json({ message: 'Error fetching quiz' });
    }
};
exports.getQuizById = getQuizById;
const updateQuiz = async (req, res) => {
    try {
        const id = String(req.params.id);
        const { title, description, course, topic, difficulty, timeLimit, isPublished, questions = [] } = req.body;
        await prisma_1.default.question.deleteMany({ where: { quizId: id } });
        const quiz = await prisma_1.default.quiz.update({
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
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error updating quiz' });
    }
};
exports.updateQuiz = updateQuiz;
const deleteQuiz = async (req, res) => {
    try {
        await prisma_1.default.quiz.delete({ where: { id: String(req.params.id) } });
        res.json({ message: 'Quiz deleted successfully' });
    }
    catch (error) {
        res.status(500).json({ message: 'Error deleting quiz' });
    }
};
exports.deleteQuiz = deleteQuiz;
const exportQuiz = async (req, res) => {
    try {
        const quiz = await prisma_1.default.quiz.findUnique({
            where: { id: String(req.params.id) },
            include: { questions: { orderBy: { order: 'asc' } }, creator: { select: { name: true } } },
        });
        if (!quiz)
            return res.status(404).json({ message: 'Quiz not found' });
        res.json({ ...quiz, exportedAt: new Date().toISOString() });
    }
    catch (error) {
        res.status(500).json({ message: 'Error exporting quiz' });
    }
};
exports.exportQuiz = exportQuiz;
const importQuiz = async (req, res) => {
    try {
        const quizData = req.body;
        const questions = quizData.questions || [];
        const quiz = await prisma_1.default.quiz.create({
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
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error importing quiz' });
    }
};
exports.importQuiz = importQuiz;
//# sourceMappingURL=quizController.js.map