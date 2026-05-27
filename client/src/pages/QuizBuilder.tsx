import React from 'react';
import { Download, Plus, Trash2, Upload } from 'lucide-react';
import Editor from '@monaco-editor/react';
import api from '../lib/api';
import type { Question, QuestionType, Quiz } from '../lib/types';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader } from '../components/ui/Card';
import { Input } from '../components/ui/Input';

const emptyQuestion = (): Question => ({
  type: 'MULTIPLE_CHOICE',
  text: '',
  options: ['Option A', 'Option B', 'Option C', 'Option D'],
  correctAnswer: 'Option A',
  points: 1,
});

export const QuizBuilder: React.FC = () => {
  const [quizzes, setQuizzes] = React.useState<Quiz[]>([]);
  const [title, setTitle] = React.useState('Programming Languages Quiz');
  const [topic, setTopic] = React.useState('Language Design');
  const [difficulty, setDifficulty] = React.useState('Beginner');
  const [timeLimit, setTimeLimit] = React.useState(15);
  const [description, setDescription] = React.useState('');
  const [questions, setQuestions] = React.useState<Question[]>([emptyQuestion()]);
  const [saving, setSaving] = React.useState(false);

  const loadQuizzes = React.useCallback(() => {
    api.get('/quizzes').then((res) => setQuizzes(res.data));
  }, []);

  React.useEffect(() => {
    loadQuizzes();
  }, [loadQuizzes]);

  const updateQuestion = (index: number, patch: Partial<Question>) => {
    setQuestions((current) => current.map((question, i) => i === index ? { ...question, ...patch } : question));
  };

  const saveQuiz = async () => {
    setSaving(true);
    await api.post('/quizzes', {
      title,
      description,
      course: 'Programming Languages',
      topic,
      difficulty,
      timeLimit,
      questions,
    });
    setQuestions([emptyQuestion()]);
    setSaving(false);
    loadQuizzes();
  };

  const exportQuiz = async (id: string) => {
    const res = await api.get(`/quizzes/${id}/export`);
    const url = URL.createObjectURL(new Blob([JSON.stringify(res.data, null, 2)], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `${res.data.title}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const importQuiz = async (file: File) => {
    const data = JSON.parse(await file.text());
    await api.post('/quizzes/import', data);
    loadQuizzes();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-950 dark:text-white">Quiz Builder</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">Create reusable programming language assessments with code, text, and objective questions.</p>
      </div>

      <Card>
        <CardHeader><h2 className="font-semibold">Quiz Details</h2></CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          <Input label="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
          <Input label="Topic" value={topic} onChange={(e) => setTopic(e.target.value)} />
          <Input label="Difficulty" value={difficulty} onChange={(e) => setDifficulty(e.target.value)} />
          <Input label="Time limit in minutes" type="number" value={timeLimit} onChange={(e) => setTimeLimit(Number(e.target.value))} />
          <div className="md:col-span-2">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Description</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} className="mt-1 min-h-20 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" />
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
        {questions.map((question, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between">
              <h2 className="font-semibold">Question {index + 1}</h2>
              <Button variant="ghost" size="sm" onClick={() => setQuestions((items) => items.filter((_, i) => i !== index))}><Trash2 size={16} /></Button>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-3">
                <div>
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Type</label>
                  <select value={question.type} onChange={(e) => updateQuestion(index, { type: e.target.value as QuestionType, options: e.target.value === 'TEXT' || e.target.value === 'CODE' ? null : question.options || ['True', 'False'] })} className="mt-1 h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm dark:border-slate-700 dark:bg-slate-950">
                    <option value="MULTIPLE_CHOICE">Multiple choice</option>
                    <option value="MULTI_SELECT">Multi-select</option>
                    <option value="TRUE_FALSE">True/false</option>
                    <option value="TEXT">Short text</option>
                    <option value="CODE">Code</option>
                  </select>
                </div>
                <Input label="Points" type="number" value={question.points} onChange={(e) => updateQuestion(index, { points: Number(e.target.value) })} />
                {question.type === 'CODE' && <Input label="Language" value={question.language || 'typescript'} onChange={(e) => updateQuestion(index, { language: e.target.value })} />}
              </div>

              <Input label="Prompt" value={question.text} onChange={(e) => updateQuestion(index, { text: e.target.value })} />

              {question.options && question.type !== 'TEXT' && question.type !== 'CODE' && (
                <div className="grid gap-2 md:grid-cols-2">
                  {question.options.map((option, optionIndex) => (
                    <Input key={optionIndex} label={`Option ${optionIndex + 1}`} value={option} onChange={(e) => {
                      const next = [...(question.options || [])];
                      next[optionIndex] = e.target.value;
                      updateQuestion(index, { options: next });
                    }} />
                  ))}
                </div>
              )}

              {question.type === 'CODE' && (
                <div>
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Starter code</label>
                  <div className="mt-1 overflow-hidden rounded-md border border-slate-300 dark:border-slate-700">
                    <Editor height="180px" language={question.language || 'typescript'} theme="vs-dark" value={question.starterCode || ''} onChange={(value) => updateQuestion(index, { starterCode: value || '' })} />
                  </div>
                </div>
              )}

              <Input label="Correct answer" value={Array.isArray(question.correctAnswer) ? question.correctAnswer.join(', ') : question.correctAnswer} onChange={(e) => updateQuestion(index, { correctAnswer: question.type === 'MULTI_SELECT' ? e.target.value.split(',').map((item) => item.trim()) : e.target.value })} />
              <Input label="Explanation" value={question.explanation || ''} onChange={(e) => updateQuestion(index, { explanation: e.target.value })} />
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex flex-wrap gap-3">
        <Button variant="outline" onClick={() => setQuestions((items) => [...items, emptyQuestion()])}><Plus size={18} className="mr-2" />Add question</Button>
        <Button onClick={saveQuiz} isLoading={saving}>Save quiz</Button>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <h2 className="font-semibold">Existing Quizzes</h2>
          <label className="inline-flex cursor-pointer items-center rounded-md border border-slate-300 px-3 py-2 text-sm font-medium dark:border-slate-700">
            <Upload size={16} className="mr-2" />Import
            <input type="file" accept="application/json" className="hidden" onChange={(e) => e.target.files?.[0] && importQuiz(e.target.files[0])} />
          </label>
        </CardHeader>
        <CardContent className="space-y-3">
          {quizzes.map((quiz) => (
            <div key={quiz.id} className="flex items-center justify-between gap-4 border-b border-slate-100 pb-3 last:border-0 dark:border-slate-800">
              <div>
                <p className="font-medium">{quiz.title}</p>
                <p className="text-sm text-slate-500">{quiz.topic} · {quiz._count?.questions} questions</p>
              </div>
              <Button variant="outline" size="sm" onClick={() => exportQuiz(quiz.id)}><Download size={16} className="mr-2" />Export</Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
};
