import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Editor from '@monaco-editor/react';
import api from '../lib/api';
import type { Question, Quiz } from '../lib/types';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader } from '../components/ui/Card';

export const TakeQuiz: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quiz, setQuiz] = React.useState<Quiz | null>(null);
  const [attemptId, setAttemptId] = React.useState<string | null>(null);
  const [answers, setAnswers] = React.useState<Record<string, string | string[]>>({});
  const [secondsLeft, setSecondsLeft] = React.useState(0);
  const [result, setResult] = React.useState<any>(null);

  React.useEffect(() => {
    if (!id) return;
    api.get(`/quizzes/${id}`).then(async (res) => {
      setQuiz(res.data);
      setSecondsLeft(res.data.timeLimit * 60);
      const attempt = await api.post('/quizzes/attempts', { quizId: id });
      setAttemptId(attempt.data.id);
    });
  }, [id]);

  const submit = React.useCallback(async () => {
    if (!attemptId || result) return;
    const payload = Object.entries(answers).map(([questionId, content]) => ({ questionId, content }));
    const res = await api.post(`/quizzes/attempts/${attemptId}/submit`, { answers: payload });
    setResult(res.data);
  }, [answers, attemptId, result]);

  React.useEffect(() => {
    if (!quiz || result) return;
    if (secondsLeft <= 0) {
      submit();
      return;
    }
    const timer = window.setInterval(() => setSecondsLeft((value) => value - 1), 1000);
    return () => window.clearInterval(timer);
  }, [quiz, result, secondsLeft, submit]);

  const setAnswer = (questionId: string, value: string | string[]) => {
    setAnswers((current) => ({ ...current, [questionId]: value }));
  };

  const renderQuestion = (question: Question) => {
    const questionId = question.id!;
    if (question.type === 'CODE') {
      return (
        <div className="overflow-hidden rounded-md border border-slate-300 dark:border-slate-700">
          <Editor height="240px" language={question.language || 'typescript'} theme="vs-dark" value={String(answers[questionId] || question.starterCode || '')} onChange={(value) => setAnswer(questionId, value || '')} />
        </div>
      );
    }

    if (question.type === 'TEXT') {
      return <textarea className="min-h-24 w-full rounded-md border border-slate-300 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-950" value={String(answers[questionId] || '')} onChange={(e) => setAnswer(questionId, e.target.value)} />;
    }

    if (question.type === 'MULTI_SELECT') {
      const values = Array.isArray(answers[questionId]) ? answers[questionId] as string[] : [];
      return (
        <div className="grid gap-2 sm:grid-cols-2">
          {(question.options || []).map((option) => (
            <label key={option} className="flex cursor-pointer items-center gap-2 rounded-md border border-slate-200 p-3 dark:border-slate-800">
              <input type="checkbox" checked={values.includes(option)} onChange={(e) => setAnswer(questionId, e.target.checked ? [...values, option] : values.filter((value) => value !== option))} />
              <span>{option}</span>
            </label>
          ))}
        </div>
      );
    }

    return (
      <div className="grid gap-2 sm:grid-cols-2">
        {(question.options || (question.type === 'TRUE_FALSE' ? ['True', 'False'] : [])).map((option) => (
          <label key={option} className="flex cursor-pointer items-center gap-2 rounded-md border border-slate-200 p-3 dark:border-slate-800">
            <input type="radio" name={questionId} checked={answers[questionId] === option} onChange={() => setAnswer(questionId, option)} />
            <span>{option}</span>
          </label>
        ))}
      </div>
    );
  };

  if (!quiz) return <Card><CardContent>Loading quiz...</CardContent></Card>;

  if (result) {
    return (
      <Card className="mx-auto max-w-2xl">
        <CardHeader>
          <h1 className="text-2xl font-bold">Quiz submitted</h1>
          <p className="text-slate-500">{quiz.title}</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-lg bg-primary-50 p-6 text-center dark:bg-primary-900/20">
            <p className="text-sm text-slate-500">Score</p>
            <p className="text-5xl font-bold text-primary-700 dark:text-primary-300">{Math.round(result.score)}%</p>
            <p className="mt-2 text-sm">{result.earnedPoints} of {result.totalPoints} points</p>
          </div>
          <Button onClick={() => navigate('/attempts')} className="w-full">View attempts</Button>
        </CardContent>
      </Card>
    );
  }

  const minutes = Math.floor(secondsLeft / 60).toString().padStart(2, '0');
  const seconds = (secondsLeft % 60).toString().padStart(2, '0');

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-950 dark:text-white">{quiz.title}</h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">{quiz.description}</p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-center dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs uppercase text-slate-500">Time left</p>
          <p className="text-2xl font-bold">{minutes}:{seconds}</p>
        </div>
      </div>

      {quiz.questions?.map((question, index) => (
        <Card key={question.id}>
          <CardHeader>
            <div className="flex items-start justify-between gap-4">
              <h2 className="font-semibold">Question {index + 1}</h2>
              <span className="text-sm text-slate-500">{question.points} pts</span>
            </div>
            <p className="mt-2 text-slate-700 dark:text-slate-300">{question.text}</p>
          </CardHeader>
          <CardContent>{renderQuestion(question)}</CardContent>
        </Card>
      ))}

      <Button size="lg" onClick={submit}>Submit quiz</Button>
    </div>
  );
};
