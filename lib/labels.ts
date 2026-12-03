import type { Lang } from "@/lib/i18n/config";

type Pair = { en: string; el: string };

const pair = (en: string, el: string): Pair => ({ en, el });

export function localized(value: Pair | undefined, lang: Lang) {
  if (!value) return "";
  return lang === "el" ? value.el : value.en;
}

const SUBJECTS: Record<string, Pair> = {
  Mathematics: pair("Mathematics", "Μαθηματικά"),
  Maths: pair("Maths", "Μαθηματικά"),
  Physics: pair("Physics", "Φυσική"),
  Chemistry: pair("Chemistry", "Χημεία"),
  Biology: pair("Biology", "Βιολογία"),
  "Modern Greek": pair("Modern Greek", "Νεοελληνική Γλώσσα"),
  "Ancient Greek": pair("Ancient Greek", "Αρχαία Ελληνικά"),
  History: pair("History", "Ιστορία"),
  English: pair("English", "Αγγλικά"),
  "Computer Science": pair("Computer Science", "Πληροφορική"),
  Economics: pair("Economics", "Οικονομικά"),
  General: pair("General", "Γενικά"),
};

const GRADES: Record<string, Pair> = {
  "Grade 1": pair("Grade 1", "Α' Δημοτικού"),
  "Grade 2": pair("Grade 2", "Β' Δημοτικού"),
  "Grade 3": pair("Grade 3", "Γ' Δημοτικού"),
  "Grade 4": pair("Grade 4", "Δ' Δημοτικού"),
  "Grade 5": pair("Grade 5", "Ε' Δημοτικού"),
  "Grade 6": pair("Grade 6", "ΣΤ' Δημοτικού"),
  "Gymnasio A": pair("Gymnasio A", "Α' Γυμνασίου"),
  "Gymnasio B": pair("Gymnasio B", "Β' Γυμνασίου"),
  "Gymnasio C": pair("Gymnasio C", "Γ' Γυμνασίου"),
  "Lykeio A": pair("Lykeio A", "Α' Λυκείου"),
  "Lykeio B": pair("Lykeio B", "Β' Λυκείου"),
  "Lykeio C": pair("Lykeio C", "Γ' Λυκείου"),
};

const LEVELS: Record<string, Pair> = {
  primary: pair("Primary school", "Δημοτικό"),
  middle: pair("Middle school", "Γυμνάσιο"),
  high: pair("High school", "Λύκειο"),
};

const LEVEL_DESCRIPTIONS: Record<string, Pair> = {
  primary: pair("Dimotiko · Grades 1–6", "Δημοτικό · Τάξεις Α'–ΣΤ'"),
  middle: pair("Gymnasio · Grades A–C", "Γυμνάσιο · Τάξεις Α'–Γ'"),
  high: pair("Lykeio · Grades A–C", "Λύκειο · Τάξεις Α'–Γ'"),
};

const CURRICULA: Record<string, Pair> = {
  greek: pair("Greek curriculum", "Ελληνικό πρόγραμμα σπουδών"),
  international: pair("International curriculum", "Διεθνές πρόγραμμα σπουδών"),
};

const CURRICULA_DESCRIPTIONS: Record<string, Pair> = {
  greek: pair(
    "Aligned with the Greek Ministry of Education",
    "Σύμφωνο με το Υπουργείο Παιδείας",
  ),
  international: pair("IB, IGCSE and international standards", "IB, IGCSE και διεθνή πρότυπα"),
};

const LANGUAGES: Record<string, Pair> = {
  en: pair("English", "Αγγλικά"),
  el: pair("Greek", "Ελληνικά"),
};

const DIFFICULTIES: Record<string, Pair> = {
  Easy: pair("Easy", "Εύκολο"),
  Medium: pair("Medium", "Μέτριο"),
  Hard: pair("Hard", "Δύσκολο"),
  Adaptive: pair("Adaptive", "Προσαρμοστικό"),
};

const WEEKDAYS: Pair[] = [
  pair("Mon", "Δευ"),
  pair("Tue", "Τρι"),
  pair("Wed", "Τετ"),
  pair("Thu", "Πεμ"),
  pair("Fri", "Παρ"),
  pair("Sat", "Σαβ"),
  pair("Sun", "Κυρ"),
];

const MONTHS: Pair[] = [
  pair("January", "Ιανουάριος"),
  pair("February", "Φεβρουάριος"),
  pair("March", "Μάρτιος"),
  pair("April", "Απρίλιος"),
  pair("May", "Μάιος"),
  pair("June", "Ιούνιος"),
  pair("July", "Ιούλιος"),
  pair("August", "Αύγουστος"),
  pair("September", "Σεπτέμβριος"),
  pair("October", "Οκτώβριος"),
  pair("November", "Νοέμβριος"),
  pair("December", "Δεκέμβριος"),
];

export function subjectLabel(value: string, lang: Lang) {
  return localized(SUBJECTS[value], lang) || value;
}

export function gradeLabel(value: string, lang: Lang) {
  return localized(GRADES[value], lang) || value;
}

export function levelLabel(value: string, lang: Lang) {
  return localized(LEVELS[value], lang) || value;
}

export function levelDescription(value: string, lang: Lang) {
  return localized(LEVEL_DESCRIPTIONS[value], lang) || "";
}

export function curriculumLabel(value: string, lang: Lang) {
  return localized(CURRICULA[value], lang) || value;
}

export function curriculumDescription(value: string, lang: Lang) {
  return localized(CURRICULA_DESCRIPTIONS[value], lang) || "";
}

export function languageLabel(value: string, lang: Lang) {
  return localized(LANGUAGES[value], lang) || value;
}

export function difficultyLabel(value: string, lang: Lang) {
  return localized(DIFFICULTIES[value], lang) || value;
}

export function weekdayLabel(index: number, lang: Lang) {
  return localized(WEEKDAYS[index], lang);
}

export function monthLabel(index: number, lang: Lang) {
  return localized(MONTHS[index], lang);
}

export const weekdayPairs = WEEKDAYS;
export const monthPairs = MONTHS;
