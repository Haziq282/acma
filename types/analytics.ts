export interface AnalyticsSummary {
  totalQuestions: number;
  correctAnswers: number;
  overallAccuracy: number;
  testsCompleted: number;
  studyHours: number;
  rank: number;
}

export interface SubjectAnalytics {
  subject: string;
  attempted: number;
  correct: number;
  percent: number;
  trend: "up" | "down" | "stable";
}

export interface WeeklyActivity {
  day: string;
  questionsAttempted: number;
  correctAnswers: number;
}
