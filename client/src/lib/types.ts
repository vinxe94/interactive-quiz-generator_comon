export type Role = 'ADMIN' | 'STUDENT';

export type QuestionType = 'MULTIPLE_CHOICE' | 'MULTI_SELECT' | 'TRUE_FALSE' | 'TEXT' | 'CODE';

export interface User {
  id: string;
  email: string;
  name: string;
  role: Role;
}

export interface Question {
  id?: string;
  type: QuestionType;
  text: string;
  language?: string;
  starterCode?: string;
  options?: string[] | null;
  correctAnswer: string | string[];
  explanation?: string;
  points: number;
  order?: number;
}

export interface Quiz {
  id: string;
  title: string;
  description?: string;
  course: string;
  topic?: string;
  difficulty: string;
  timeLimit: number;
  isPublished: boolean;
  questions?: Question[];
  creator?: { name: string };
  _count?: { questions: number; attempts: number };
}

export interface Attempt {
  id: string;
  quizId: string;
  score?: number;
  earnedPoints?: number;
  totalPoints?: number;
  startedAt: string;
  completedAt?: string;
  quiz: Pick<Quiz, 'title' | 'topic' | 'difficulty'>;
  user?: { name: string; email: string };
}
