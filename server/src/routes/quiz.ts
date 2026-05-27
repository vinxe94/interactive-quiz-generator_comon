import { Router } from 'express';
import { createQuiz, getQuizzes, getQuizById, updateQuiz, deleteQuiz, importQuiz, exportQuiz } from '../controllers/quizController';
import { startAttempt, submitAttempt, getAttempts } from '../controllers/attemptController';
import { getAdminStats } from '../controllers/analyticsController';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

// Analytics and attempt routes must appear before /:id.
router.get('/admin/stats', authenticate, authorize(['ADMIN']), getAdminStats);
router.post('/import', authenticate, authorize(['ADMIN']), importQuiz);
router.post('/attempts', authenticate, startAttempt);
router.post('/attempts/:id/submit', authenticate, submitAttempt);
router.get('/user/attempts', authenticate, getAttempts);

// Quiz routes
router.get('/', authenticate, getQuizzes);
router.post('/', authenticate, authorize(['ADMIN']), createQuiz);
router.get('/:id', authenticate, getQuizById);
router.put('/:id', authenticate, authorize(['ADMIN']), updateQuiz);
router.delete('/:id', authenticate, authorize(['ADMIN']), deleteQuiz);
router.get('/:id/export', authenticate, authorize(['ADMIN']), exportQuiz);

export default router;
