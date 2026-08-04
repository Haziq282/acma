// ─── User & Auth ────────────────────────────────────────────────────────────

export interface User {
  id: string;
  email: string;
  fullName: string;
  createdAt: string;
}

// ─── Exam & Practice ─────────────────────────────────────────────────────────

export type ExamCategory =
  | "cadet-college"
  | "mdcat"
  | "css"
  | "issb"
  | "pms"
  | "other";

export type DifficultyLevel = "easy" | "medium" | "hard";

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  subject: string;
  topic: string;
  difficulty: DifficultyLevel;
  examCategory: ExamCategory;
}

export interface TestAttempt {
  id: string;
  userId: string;
  examCategory: ExamCategory;
  subject: string;
  score: number;
  total: number;
  timeTakenSeconds: number;
  completedAt: string;
}

export interface SubjectProgress {
  subject: string;
  attempted: number;
  correct: number;
  percent: number;
}
