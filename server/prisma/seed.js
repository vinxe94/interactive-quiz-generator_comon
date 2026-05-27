const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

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
            points: 1,
            order: 2,
          },
          {
            type: 'TEXT',
            text: 'What keyword declares a block-scoped variable in JavaScript?',
            correctAnswer: 'let',
            points: 1,
            order: 3,
          },
          {
            type: 'CODE',
            text: 'Complete a TypeScript identity function named identity.',
            language: 'typescript',
            starterCode: 'function identity<T>(value: T): T {\n  // return the input value\n}',
            correctAnswer: 'function identity<T>(value: T): T {\n  return value;\n}',
            points: 3,
            order: 4,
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
