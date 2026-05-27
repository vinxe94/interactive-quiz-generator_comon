import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  await prisma.answer.deleteMany();
  await prisma.attempt.deleteMany();
  await prisma.question.deleteMany();
  await prisma.quiz.deleteMany();
  await prisma.user.deleteMany();

  const admin = await prisma.user.create({
    data: {
      email: 'admin@example.com',
      name: 'Dr. Ada Compiler',
      password: await bcrypt.hash('admin123', 10),
      role: 'ADMIN',
    },
  });

  await prisma.user.create({
    data: {
      email: 'student@example.com',
      name: 'Grace Student',
      password: await bcrypt.hash('student123', 10),
      role: 'STUDENT',
    },
  });

  await prisma.quiz.create({
    data: {
      title: 'Programming Language Fundamentals',
      description: 'A mixed quiz on paradigms, typing, scope, and runtime behavior.',
      course: 'Programming Languages',
      topic: 'Core Concepts',
      difficulty: 'Beginner',
      timeLimit: 20,
      creatorId: admin.id,
      questions: {
        create: [
          {
            type: 'MULTIPLE_CHOICE',
            text: 'Which paradigm treats computation as the evaluation of mathematical functions?',
            options: ['Object-oriented', 'Functional', 'Procedural', 'Logic'],
            correctAnswer: 'Functional',
            explanation: 'Functional programming emphasizes pure functions, immutability, and expression evaluation.',
            points: 1,
            order: 0,
          },
          {
            type: 'MULTI_SELECT',
            text: 'Select the languages commonly associated with static typing.',
            options: ['Java', 'TypeScript', 'Python', 'C'],
            correctAnswer: ['Java', 'TypeScript', 'C'],
            explanation: 'Python is dynamically typed; Java, TypeScript, and C use static type checking.',
            points: 2,
            order: 1,
          },
          {
            type: 'TRUE_FALSE',
            text: 'Lexical scoping resolves variable names based on where functions are defined in source code.',
            options: ['True', 'False'],
            correctAnswer: 'True',
            explanation: 'Lexical scope is determined by program text, not by the runtime call stack.',
            points: 1,
            order: 2,
          },
          {
            type: 'TEXT',
            text: 'What keyword declares a block-scoped variable in JavaScript?',
            correctAnswer: 'let',
            explanation: '`let` and `const` are block scoped; `var` is function scoped.',
            points: 1,
            order: 3,
          },
          {
            type: 'CODE',
            text: 'Complete a TypeScript identity function named identity.',
            language: 'typescript',
            starterCode: 'function identity<T>(value: T): T {\n  // return the input value\n}',
            correctAnswer: 'function identity<T>(value: T): T {\n  return value;\n}',
            explanation: 'The function returns the same generic value it receives.',
            points: 3,
            order: 4,
          },
        ],
      },
    },
  });

  await prisma.quiz.create({
    data: {
      title: 'Interpreters and Runtime Behavior',
      description: 'Practice questions about evaluation, memory, and execution models.',
      course: 'Programming Languages',
      topic: 'Runtime Systems',
      difficulty: 'Intermediate',
      timeLimit: 15,
      creatorId: admin.id,
      questions: {
        create: [
          {
            type: 'MULTIPLE_CHOICE',
            text: 'What does garbage collection primarily manage?',
            options: ['Syntax errors', 'Memory reclamation', 'CPU scheduling', 'Source formatting'],
            correctAnswer: 'Memory reclamation',
            points: 1,
            order: 0,
          },
          {
            type: 'TEXT',
            text: 'Name the data structure commonly used to manage function calls.',
            correctAnswer: 'stack',
            points: 1,
            order: 1,
          },
        ],
      },
    },
  });

  console.log('Seed data created: admin@example.com/admin123 and student@example.com/student123');
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
