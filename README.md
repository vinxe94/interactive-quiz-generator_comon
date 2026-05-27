# Interactive Quiz Generator

A full-stack quiz platform for a Programming Languages course. Instructors can create mixed-format quizzes, export/import quiz JSON, and review class analytics. Students can take timed quizzes with multiple choice, multi-select, text, true/false, and Monaco-powered code questions.

## Tech Stack

- React + TypeScript
- Tailwind CSS
- Monaco Editor
- Node.js + Express
- PostgreSQL
- Prisma ORM
- JWT authentication

## Folder Structure

```text
client/
  src/
    components/      Reusable layout and UI components
    context/         Auth and theme providers
    lib/             API client, utilities, shared types
    pages/           Login, dashboard, builder, quiz taking, analytics
server/
  prisma/
    schema.prisma    PostgreSQL Prisma schema
    seed.ts          Sample users and programming-language quizzes
  src/
    controllers/     Auth, quiz, attempt, analytics logic
    middleware/      JWT auth and role guards
    routes/          Express routes
    lib/             Prisma client
```

## Setup

1. Create a PostgreSQL database.

```bash
createdb interactive_quiz_generator
```

2. Configure the backend.

```bash
cd server
cp .env.example .env
```

Edit `server/.env` if your PostgreSQL username, password, host, or port differ.

3. Install dependencies.

```bash
cd server
npm install

cd ../client
npm install
```

4. Create tables and seed sample data.

```bash
cd ../server
npm run prisma:migrate -- --name init
npm run seed
```

5. Run the app with two terminals.

Backend:

```bash
cd server
npm run dev
```

Frontend:

```bash
cd client
npm run dev
```

Open `http://localhost:5173`.

## Demo Accounts

```text
Admin:   admin@example.com / admin123
Student: student@example.com / student123
```

## Core Features

- JWT authentication with Admin and Student roles
- Role-aware navigation and protected routes
- Quiz creation for Programming Languages topics
- Multiple question types: multiple choice, multi-select, true/false, text, code
- Monaco Editor for code prompts and answers
- Timed quiz attempts
- Automatic scoring with point totals
- Student attempt history
- Admin analytics dashboard
- JSON import/export for quizzes
- Responsive Tailwind UI
- Dark/light mode toggle

## Useful Commands

```bash
# Backend
npm run dev
npm run build
npm run prisma:generate
npm run prisma:migrate
npm run seed

# Frontend
npm run dev
npm run build
npm run lint
```
