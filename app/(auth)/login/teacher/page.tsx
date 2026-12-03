import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/login-form";
import { getLang } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return lang === "el"
    ? { title: '??????? ?????????????', description: '???????? ???? ???? ????????????? ??? StudyAI.' }
    : { title: 'Teacher login', description: 'Sign in to the StudyAI teacher workspace.' };
}

export default function TeacherLoginPage() {
  return <LoginForm role="teacher" />;
}
