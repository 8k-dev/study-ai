import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/login-form";
import { getLang } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return lang === "el"
    ? { title: '??????? ??????', description: '???????? ???? ???????? ??? ???? ??? StudyAI.' }
    : { title: 'Student login', description: 'Sign in to your StudyAI student learning space.' };
}

export default function StudentLoginPage() {
  return <LoginForm role="student" />;
}
