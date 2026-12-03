import type { Metadata } from "next";
import { DailyFocus } from "@/components/dashboard/daily-focus";
import { DashboardHero } from "@/components/dashboard/dashboard-hero";
import { HomeworkReminders } from "@/components/dashboard/homework-reminders";
import { QuickActions } from "@/components/dashboard/quick-actions";
import { RecentActivity } from "@/components/dashboard/recent-activity";
import { StatsRow } from "@/components/dashboard/stats-row";
import { StudyInsight } from "@/components/dashboard/study-insight";
import { SubjectProgress } from "@/components/dashboard/subject-progress";
import { UpcomingExams } from "@/components/dashboard/upcoming-exams";
import { WeeklyProgress } from "@/components/dashboard/weekly-progress";
import { getDemoExams } from "@/lib/demo-data";
import { getLang } from "@/lib/i18n/server";

export const metadata: Metadata = {
  title: "Αρχική",
};

export default async function DashboardPage() {
  const lang = await getLang();
  const exams = getDemoExams(lang);

  return (
    <div className="space-y-5">
      <DashboardHero />
      <StatsRow />

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_336px]">
        <div className="min-w-0 space-y-5">
          <QuickActions />
          <div className="grid gap-5 md:grid-cols-2">
            <WeeklyProgress />
            <SubjectProgress />
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            <HomeworkReminders />
            <RecentActivity />
          </div>
        </div>

        <aside
          aria-label={lang === "el" ? "Σήμερα με μια ματιά" : "Today at a glance"}
          className="space-y-5"
        >
          <DailyFocus />
          <UpcomingExams exams={exams} />
          <StudyInsight />
        </aside>
      </div>

      <p className="pb-2 text-center text-[10px] text-muted-foreground lg:text-left">
        {lang === "el"
          ? "Δείγμα δεδομένων μαθητή · Demo Φάσης 1 του StudyAI"
          : "Sample student data · StudyAI Phase 1 demo"}
      </p>
    </div>
  );
}
