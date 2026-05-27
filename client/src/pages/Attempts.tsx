import React from 'react';
import api from '../lib/api';
import type { Attempt } from '../lib/types';
import { Card, CardContent, CardHeader } from '../components/ui/Card';
import { useAuth } from '../context/AuthContext';

export const Attempts: React.FC = () => {
  const { user } = useAuth();
  const [attempts, setAttempts] = React.useState<Attempt[]>([]);

  React.useEffect(() => {
    api.get('/quizzes/user/attempts').then((res) => setAttempts(res.data));
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-950 dark:text-white">
          {user?.role === 'ADMIN' ? 'All Attempts' : 'My Attempts'}
        </h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">Review scores and submitted quiz activity.</p>
      </div>

      <Card>
        <CardHeader><h2 className="font-semibold">Submissions</h2></CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-xs uppercase text-slate-500">
              <tr>
                {user?.role === 'ADMIN' && <th className="py-3 pr-4">Student</th>}
                <th className="py-3 pr-4">Quiz</th>
                <th className="py-3 pr-4">Topic</th>
                <th className="py-3 pr-4">Score</th>
                <th className="py-3 pr-4">Completed</th>
              </tr>
            </thead>
            <tbody>
              {attempts.map((attempt) => (
                <tr key={attempt.id} className="border-t border-slate-100 dark:border-slate-800">
                  {user?.role === 'ADMIN' && <td className="py-3 pr-4">{attempt.user?.name}</td>}
                  <td className="py-3 pr-4 font-medium">{attempt.quiz.title}</td>
                  <td className="py-3 pr-4">{attempt.quiz.topic || 'General'}</td>
                  <td className="py-3 pr-4">{attempt.completedAt ? `${Math.round(attempt.score || 0)}%` : 'In progress'}</td>
                  <td className="py-3 pr-4">{attempt.completedAt ? new Date(attempt.completedAt).toLocaleString() : '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
};
