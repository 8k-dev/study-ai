import type { Metadata } from "next";
import { ResetPasswordForm } from "@/components/auth/reset-password-form";
import { getLang } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return lang === "el"
    ? { title: "Νέος κωδικός", description: "Ορίστε νέο κωδικό πρόσβασης για τον λογαριασμό σας στο StudyAI." }
    : { title: "Set new password", description: "Set a new password for your StudyAI account." };
}

export default function ResetPasswordPage() {
  return <ResetPasswordForm />;
}
