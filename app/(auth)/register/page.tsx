import type { Metadata } from "next";
import { RegisterForm } from "@/components/auth/register-form";
import { getLang } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return lang === "el"
    ? { title: "Δημιουργία λογαριασμού", description: "Δημιούργησε δωρεάν λογαριασμό στο StudyAI και ξεκίνα να μαθαίνεις." }
    : { title: "Create account", description: "Create your free StudyAI account and start learning." };
}

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ code?: string }>;
}) {
  const { code } = await searchParams;
  return <RegisterForm initialCode={code ?? ""} />;
}
