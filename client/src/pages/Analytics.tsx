import React from 'react';
import { BarChart3, BookOpen, Target, Users } from 'lucide-react';
import api from '../lib/api';
import { Card, CardContent, CardHeader } from '../components/ui/Card';

interface Stats {
  quizCount: number;
  userCount: number;
  attemptCount: number;
  averageScore: number;
  recentAttempts: Array<{ id: string; score: number; user: { name: string }; quiz: { title: string; topic?: string } }>;
  quizPerformance: Array<{ id: string; title: string; topic?: string; attempts: number; questions: number; averageScore: number }>;
}

export const Analytics: React.FC = () => {
  const [stats, setStats] = React.useState<Stats | null>(null);

  React.useEffect(() => {
    api.get('/quizzes/admin/stats').then((res) => setStats(res.data));
  }, []);

  if (!stats) return <Card><CardContent>Loading analytics...</CardContent></Card>;

  const tiles = [
    { label: 'Quizzes', value: stats.quizCount, icon: BookOpen },
    { label: 'Students', value: stats.userCount, icon: Users },
    { label: 'Submissions', value: stats.attemptCount, icon: BarChart3 },
    { label: 'Average score', value: `${Math.round(stats.averageScore)}%`, icon: Target },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-950 dark:text-white">Analytics</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">Track quiz activity and class performance.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        {tiles.map((tile) => (
          <Card key={tile.label}>
            <CardContent className="flex items-center gap-3">
              <tile.icon className="text-primary-600" />
              <div>
                <p className="text-2xl font-bold">{tile.value}</p>
                <p className="text-sm text-slate-500">{tile.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader><h2 className="font-semibold">Quiz Performance</h2></CardHeader>
          <CardContent className="space-y-4">
            {stats.quizPerformance.map((quiz) => (
              <div key={quiz.id}>
                <div className="flex justify-between text-sm">
                  <span className="font-medium">{quiz.title}</span>
                  <span>{quiz.averageScore}%</span>
                </div>
                <div className="mt-2 h-2 rounded bg-slate-100 dark:bg-slate-800">
                  <div className="h-2 rounded bg-primary-600" style={{ width: `${quiz.averageScore}%` }} />
                </div>
                <p className="mt-1 text-xs text-slate-500">{quiz.attempts} attempts · {quiz.questions} questions</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><h2 className="font-semibold">Recent Attempts</h2></CardHeader>
          <CardContent className="space-y-3">
            {stats.recentAttempts.map((attempt) => (
              <div key={attempt.id} className="flex items-center justify-between border-b border-slate-100 pb-3 last:border-0 dark:border-slate-800">
                <div>
                  <p className="font-medium">{attempt.user.name}</p>
                  <p className="text-sm text-slate-500">{attempt.quiz.title}</p>
                </div>
                <span className="rounded-md bg-slate-100 px-2 py-1 text-sm font-semibold dark:bg-slate-800">{Math.round(attempt.score)}%</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
