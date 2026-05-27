"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const quizController_1 = require("../controllers/quizController");
const attemptController_1 = require("../controllers/attemptController");
const analyticsController_1 = require("../controllers/analyticsController");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
// Analytics and attempt routes must appear before /:id.
router.get('/admin/stats', auth_1.authenticate, (0, auth_1.authorize)(['ADMIN']), analyticsController_1.getAdminStats);
router.post('/import', auth_1.authenticate, (0, auth_1.authorize)(['ADMIN']), quizController_1.importQuiz);
router.post('/attempts', auth_1.authenticate, attemptController_1.startAttempt);
router.post('/attempts/:id/submit', auth_1.authenticate, attemptController_1.submitAttempt);
router.get('/user/attempts', auth_1.authenticate, attemptController_1.getAttempts);
// Quiz routes
router.get('/', auth_1.authenticate, quizController_1.getQuizzes);
router.post('/', auth_1.authenticate, (0, auth_1.authorize)(['ADMIN']), quizController_1.createQuiz);
router.get('/:id', auth_1.authenticate, quizController_1.getQuizById);
router.put('/:id', auth_1.authenticate, (0, auth_1.authorize)(['ADMIN']), quizController_1.updateQuiz);
router.delete('/:id', auth_1.authenticate, (0, auth_1.authorize)(['ADMIN']), quizController_1.deleteQuiz);
router.get('/:id/export', auth_1.authenticate, (0, auth_1.authorize)(['ADMIN']), quizController_1.exportQuiz);
exports.default = router;
//# sourceMappingURL=quiz.js.map