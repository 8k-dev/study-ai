export type EducationLevel = "primary" | "middle" | "high";
export type Curriculum = "greek" | "international";
export type AppLanguage = "el" | "en";
export type ThemePreference = "light" | "dark" | "system";

export interface Student {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  school: string;
  level: EducationLevel;
  grade: string;
  curriculum: Curriculum;
  language: AppLanguage;
  dailyGoalMinutes: number;
  minutesStudiedToday: number;
  weeklyGoalMinutes: number;
  studyStreak: number;
  notifyHomework: boolean;
  notifyExams: boolean;
  notifyWeeklyReport: boolean;
}

export interface Subject {
  id: string;
  name: string;
  shortName: string;
  progress: number;
  lessonsCompleted: number;
  lessonsTotal: number;
  color: string;
  accentClass: string;
  iconClass: string;
}

export interface Exam {
  id: string;
  subject: string;
  title: string;
  date: string;
  time: string;
  room: string;
  daysToStudy: number;
  type: "Exam" | "Test" | "Oral";
}

export interface HomeworkItem {
  id: string;
  subject: string;
  title: string;
  dueLabel: string;
  dueDate: string;
  priority: "high" | "medium" | "low";
  completed: boolean;
}

export interface ActivityItem {
  id: string;
  type: "tutor" | "quiz" | "flashcards" | "summary" | "planner";
  title: string;
  detail: string;
  when: string;
}

export interface PlanTask {
  id: string;
  title: string;
  subject: string;
  date: string; // ISO yyyy-mm-dd
  time: string;
  durationMinutes: number;
  kind: "homework" | "study" | "exam" | "personal";
  completed: boolean;
}

export interface Flashcard {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: string;
}

export interface ChatThread {
  id: string;
  title: string;
  subject: string;
  updatedAt: string;
  messages: ChatMessage[];
}

export interface WeeklyStudyDay {
  day: string;
  minutes: number;
}

export type AuthRole = "student" | "teacher" | "admin";
