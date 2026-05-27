import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Clock, Code2, FilePlus2, GraduationCap, Users } from 'lucide-react';
import api from '../lib/api';
import type { Quiz } from '../lib/types';
import { useAuth } from '../context/AuthContext';
import { Card, CardContent, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

export const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [quizzes, setQuizzes] = React.useState<Quiz[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    api.get('/quizzes')
      .then((res) => setQuizzes(res.data))
      .finally(() => setLoading(false));
  }, []);

  const isAdmin = user?.role === 'ADMIN';

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-medium gradient-text">Programming Languages</p>
          <h1 className="text-3xl font-bold tracking-normal text-slate-950 dark:text-white">
            {isAdmin ? 'Instructor Workspace' : 'Available Quizzes'}
          </h1>
          <p className="mt-2 max-w-2xl text-slate-600 dark:text-slate-400">
            Build and take interactive quizzes on paradigms, typing, runtime systems, and language design.
          </p>
        </div>
        {isAdmin && (
          <Link to="/admin/quizzes">
            <Button><FilePlus2 size={18} className="mr-2" />Create Quiz</Button>
          </Link>
        )}
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card><CardContent className="flex items-center gap-3"><div className="rounded-lg bg-brand-gradient p-2 text-white"><BookOpen /></div><div><p className="text-2xl font-bold">{quizzes.length}</p><p className="text-sm text-slate-500">Quizzes</p></div></CardContent></Card>
        <Card><CardContent className="flex items-center gap-3"><div className="rounded-lg bg-gradient-to-br from-emerald-400 to-cyan-500 p-2 text-white"><Code2 /></div><div><p className="text-2xl font-bold">5</p><p className="text-sm text-slate-500">Question types</p></div></CardContent></Card>
        <Card><CardContent className="flex items-center gap-3"><div className="rounded-lg bg-gradient-to-br from-amber-400 to-rose-500 p-2 text-white"><Users /></div><div><p className="text-2xl font-bold">{isAdmin ? 'Admin' : 'Student'}</p><p className="text-sm text-slate-500">Current role</p></div></CardContent></Card>
      </div>

      {loading ? (
        <Card><CardContent>Loading quizzes...</CardContent></Card>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {quizzes.map((quiz) => (
            <Card key={quiz.id}>
              <CardHeader className="space-y-2">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-semibold text-slate-950 dark:text-white">{quiz.title}</h2>
                    <p className="text-sm text-slate-500">{quiz.topic || quiz.course}</p>
                  </div>
                  <span className="rounded-md bg-brand-gradient-soft px-2 py-1 text-xs font-medium text-primary-800 dark:text-primary-100">
                    {quiz.difficulty}
                  </span>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400">{quiz.description}</p>
              </CardHeader>
              <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap gap-3 text-sm text-slate-500">
                  <span className="inline-flex items-center gap-1"><Clock size={16} />{quiz.timeLimit} min</span>
                  <span className="inline-flex items-center gap-1"><GraduationCap size={16} />{quiz._count?.questions ?? quiz.questions?.length ?? 0} questions</span>
                </div>
                {isAdmin ? (
                  <Link to="/admin/quizzes"><Button variant="outline">Manage</Button></Link>
                ) : (
                  <Link to={`/quizzes/${quiz.id}/take`}><Button>Start Quiz</Button></Link>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
