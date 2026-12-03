import type { Student } from "@/types";

export interface ProfileRow {
  id: string;
  email: string;
  first_name: string | null;
  last_name: string | null;
  role: "student" | "teacher" | "admin";
  school: string | null;
  school_code: string | null;
  level: "primary" | "middle" | "high";
  grade: string | null;
  curriculum: "greek" | "international";
  language: "el" | "en";
  daily_goal_minutes: number | null;
  weekly_goal_minutes: number | null;
  notify_homework: boolean | null;
  notify_exams: boolean | null;
  notify_weekly_report: boolean | null;
}

export function profileToStudent(row: ProfileRow, fallback: Student): Student {
  return {
    ...fallback,
    id: row.id,
    firstName: row.first_name ?? fallback.firstName,
    lastName: row.last_name ?? fallback.lastName,
    email: row.email ?? fallback.email,
    school: row.school ?? fallback.school,
    level: row.level ?? fallback.level,
    grade: row.grade ?? fallback.grade,
    curriculum: row.curriculum ?? fallback.curriculum,
    language: row.language ?? fallback.language,
    dailyGoalMinutes: row.daily_goal_minutes ?? fallback.dailyGoalMinutes,
    weeklyGoalMinutes: row.weekly_goal_minutes ?? fallback.weeklyGoalMinutes,
    notifyHomework: row.notify_homework ?? fallback.notifyHomework,
    notifyExams: row.notify_exams ?? fallback.notifyExams,
    notifyWeeklyReport: row.notify_weekly_report ?? fallback.notifyWeeklyReport,
  };
}

export function studentToProfileUpdate(student: Partial<Student>) {
  const out: Record<string, unknown> = {};
  if (student.firstName !== undefined) out.first_name = student.firstName;
  if (student.lastName !== undefined) out.last_name = student.lastName;
  if (student.school !== undefined) out.school = student.school;
  if (student.level !== undefined) out.level = student.level;
  if (student.grade !== undefined) out.grade = student.grade;
  if (student.curriculum !== undefined) out.curriculum = student.curriculum;
  if (student.language !== undefined) out.language = student.language;
  if (student.dailyGoalMinutes !== undefined) out.daily_goal_minutes = student.dailyGoalMinutes;
  if (student.weeklyGoalMinutes !== undefined) out.weekly_goal_minutes = student.weeklyGoalMinutes;
  if (student.notifyHomework !== undefined) out.notify_homework = student.notifyHomework;
  if (student.notifyExams !== undefined) out.notify_exams = student.notifyExams;
  if (student.notifyWeeklyReport !== undefined) out.notify_weekly_report = student.notifyWeeklyReport;
  return out;
}
