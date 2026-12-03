import type { AppLanguage, Curriculum, EducationLevel } from "@/types";

export const APP_NAME = "StudyAI";
export const APP_TAGLINE = "Your Personal AI Learning Assistant.";

export const EDUCATION_LEVELS: {
  value: EducationLevel;
  label: string;
  description: string;
}[] = [
  {
    value: "primary",
    label: "Primary school",
    description: "Dimotiko · Grades 1–6",
  },
  {
    value: "middle",
    label: "Middle school",
    description: "Gymnasio · Grades A–C",
  },
  {
    value: "high",
    label: "High school",
    description: "Lykeio · Grades A–C",
  },
];

export const GRADES_BY_LEVEL: Record<EducationLevel, string[]> = {
  primary: ["Grade 1", "Grade 2", "Grade 3", "Grade 4", "Grade 5", "Grade 6"],
  middle: ["Gymnasio A", "Gymnasio B", "Gymnasio C"],
  high: ["Lykeio A", "Lykeio B", "Lykeio C"],
};

export const CURRICULA: {
  value: Curriculum;
  label: string;
  description: string;
}[] = [
  {
    value: "greek",
    label: "Greek curriculum",
    description: "Aligned with the Greek Ministry of Education",
  },
  {
    value: "international",
    label: "International curriculum",
    description: "IB, IGCSE and international standards",
  },
];

export const LANGUAGES: { value: AppLanguage; label: string; native: string }[] = [
  { value: "en", label: "English", native: "English" },
  { value: "el", label: "Greek", native: "Ελληνικά" },
];

export const SUBJECTS = [
  "Mathematics",
  "Physics",
  "Chemistry",
  "Biology",
  "Modern Greek",
  "Ancient Greek",
  "History",
  "English",
  "Computer Science",
  "Economics",
] as const;

export const DIFFICULTIES = ["Easy", "Medium", "Hard", "Adaptive"] as const;
export type Difficulty = (typeof DIFFICULTIES)[number];

export const QUIZ_LENGTHS = [5, 10, 15, 20] as const;
