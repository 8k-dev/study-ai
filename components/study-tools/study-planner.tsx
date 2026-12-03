"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type FormEvent,
} from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock3,
  GraduationCap,
  Plus,
  Sparkles,
  Trash2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog } from "@/components/ui/dialog";
import { Field, Input, Select } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/switch";
import { ToolDemoNotice } from "@/components/study-tools/tool-demo-notice";
import { SUBJECTS } from "@/lib/constants";
import { createDemoExams, createDemoTasks } from "@/lib/demo-data";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import type { Exam, PlanTask } from "@/types";

const STORAGE_KEY = "studyai.planner-demo";
const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const kindStyles: Record<
  PlanTask["kind"],
  { label: string; dot: string; chip: string; icon: typeof Clock3 }
> = {
  homework: {
    label: "Homework",
    dot: "bg-amber-500",
    chip: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    icon: BookOpenCheck,
  },
  study: {
    label: "Study",
    dot: "bg-primary",
    chip: "bg-primary-soft text-primary",
    icon: Sparkles,
  },
  exam: {
    label: "Exam",
    dot: "bg-danger",
    chip: "bg-danger-soft text-danger",
    icon: GraduationCap,
  },
  personal: {
    label: "Personal",
    dot: "bg-emerald-500",
    chip: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    icon: CalendarDays,
  },
};

function iso(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

const subscribeNoop = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

/** Client-only render gate: planner state lives in localStorage. */
function useMounted() {
  return useSyncExternalStore(subscribeNoop, getClientSnapshot, getServerSnapshot);
}

function parseIso(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day, 12, 0, 0, 0);
}

function prettyDate(value: string) {
  const date = parseIso(value);
  const today = new Date();
  const tomorrow = new Date();
  tomorrow.setDate(today.getDate() + 1);
  if (value === iso(today)) return "Today";
  if (value === iso(tomorrow)) return "Tomorrow";
  return `${WEEKDAYS[(date.getDay() + 6) % 7]} ${date.getDate()} ${MONTHS[date.getMonth()].slice(0, 3)}`;
}

interface DraftTask {
  title: string;
  subject: string;
  time: string;
  durationMinutes: string;
  kind: PlanTask["kind"];
}

export function StudyPlanner() {
  const { t, lang } = useI18n();
  const mounted = useMounted();
  const [tasks, setTasks] = useState<PlanTask[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw) as PlanTask[];
    } catch {
      // Fall back to demo tasks below.
    }
    return createDemoTasks(lang);
  });
  const [exams] = useState<Exam[]>(() =>
    typeof window === "undefined" ? [] : createDemoExams(lang),
  );
  const [cursor, setCursor] = useState(() => new Date());
  const [selected, setSelected] = useState(() => iso(new Date()));
  const [dialogOpen, setDialogOpen] = useState(false);
  const [draft, setDraft] = useState<DraftTask>({
    title: "",
    subject: "Mathematics",
    time: "17:00",
    durationMinutes: "30",
    kind: "study",
  });
  const [errors, setErrors] = useState<{ title?: string; duration?: string; time?: string }>({});
  const titleRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!mounted) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // Storage unavailable — session state still works.
    }
  }, [tasks, mounted]);

  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const todayIso = iso(new Date());

  const days = useMemo(() => {
    const firstOfMonth = new Date(year, month, 1, 12);
    const offset = (firstOfMonth.getDay() + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells: (string | null)[] = Array.from({ length: offset }, () => null);
    for (let day = 1; day <= daysInMonth; day += 1) {
      cells.push(iso(new Date(year, month, day, 12)));
    }
    while (cells.length % 7 !== 0) cells.push(null);
    return cells;
  }, [year, month]);

  const tasksByDate = useMemo(() => {
    const map = new Map<string, PlanTask[]>();
    for (const task of tasks) {
      const list = map.get(task.date) ?? [];
      list.push(task);
      map.set(task.date, list);
    }
    return map;
  }, [tasks]);

  const examsByDate = useMemo(() => {
    const map = new Map<string, Exam[]>();
    for (const exam of exams) {
      const key = exam.date.slice(0, 10);
      const list = map.get(key) ?? [];
      list.push(exam);
      map.set(key, list);
    }
    return map;
  }, [exams]);

  const selectedTasks = (tasksByDate.get(selected) ?? []).sort((a, b) =>
    a.time.localeCompare(b.time),
  );
  const selectedExams = examsByDate.get(selected) ?? [];

  const weekStart = useMemo(() => {
    const date = parseIso(selected);
    const offset = (date.getDay() + 6) % 7;
    const start = new Date(date);
    start.setDate(date.getDate() - offset);
    return start;
  }, [selected]);

  const weekDates = useMemo(
    () =>
      Array.from({ length: 7 }, (_, index) => {
        const date = new Date(weekStart);
        date.setDate(weekStart.getDate() + index);
        return iso(date);
      }),
    [weekStart],
  );

  const weekTasks = tasks.filter((task) => weekDates.includes(task.date));
  const weekOpen = weekTasks.filter((task) => !task.completed).length;
  const weekMinutes = weekTasks
    .filter((task) => !task.completed)
    .reduce((sum, task) => sum + task.durationMinutes, 0);
  const weekDone = weekTasks.filter((task) => task.completed).length;

  function changeMonth(direction: 1 | -1) {
    setCursor(new Date(year, month + direction, 1, 12));
  }

  function goToday() {
    const now = new Date();
    setCursor(now);
    setSelected(iso(now));
  }

  function toggleTask(id: string, completed: boolean) {
    setTasks((current) =>
      current.map((task) => (task.id === id ? { ...task, completed } : task)),
    );
  }

  function removeTask(id: string) {
    setTasks((current) => current.filter((task) => task.id !== id));
  }

  function openDialog() {
    setDraft({
      title: "",
      subject: "Mathematics",
      time: "17:00",
      durationMinutes: "30",
      kind: "study",
    });
    setErrors({});
    setDialogOpen(true);
    setTimeout(() => titleRef.current?.focus(), 80);
  }

  function submitTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: typeof errors = {};
    if (!draft.title.trim()) nextErrors.title = "Give your task a short title.";
    if (!/^\d{2}:\d{2}$/.test(draft.time)) nextErrors.time = "Choose a valid time.";
    const duration = Number(draft.durationMinutes);
    if (!Number.isFinite(duration) || duration < 5 || duration > 240) {
      nextErrors.duration = "Duration must be between 5 and 240 minutes.";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const task: PlanTask = {
      id: `task-${Date.now()}`,
      title: draft.title.trim(),
      subject: draft.subject,
      date: selected,
      time: draft.time,
      durationMinutes: duration,
      kind: draft.kind,
      completed: false,
    };
    setTasks((current) => [...current, task]);
    setDialogOpen(false);
  }

  if (!mounted) {
    return (
      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-4">
          <Card aria-busy="true">
            <CardContent className="flex min-h-[520px] flex-col items-center justify-center gap-3 p-8 text-center">
              <span className="grid size-12 place-items-center rounded-2xl bg-primary-soft text-primary">
                <CalendarDays className="size-5 animate-pulse" aria-hidden="true" />
              </span>
              <p className="text-[12.5px] font-semibold">Loading your planner…</p>
              <p className="max-w-xs text-[11px] leading-relaxed text-muted-foreground">
                Restoring your tasks from this browser.
              </p>
            </CardContent>
          </Card>
        </div>
        <aside className="space-y-4">
          <Card aria-busy="true">
            <CardContent className="min-h-[180px] p-6" />
          </Card>
        </aside>
      </div>
    );
  }

  return (
    <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_340px]">
      <div className="space-y-4">
        <Card>
          <CardHeader className="pb-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <CalendarDays className="size-4 text-primary" aria-hidden="true" />
                  {MONTHS[month]} {year}
                </CardTitle>
                <CardDescription>
                  {weekOpen} open task{weekOpen === 1 ? "" : "s"} this week ·{" "}
                  {Math.round(weekMinutes / 60)}h planned
                </CardDescription>
              </div>
              <div className="flex items-center gap-1">
                <Button variant="outline" size="sm" onClick={goToday}>
                  Today
                </Button>
                <Button
                  variant="outline"
                  size="icon-sm"
                  onClick={() => changeMonth(-1)}
                  aria-label="Previous month"
                >
                  <ChevronLeft className="size-4" aria-hidden="true" />
                </Button>
                <Button
                  variant="outline"
                  size="icon-sm"
                  onClick={() => changeMonth(1)}
                  aria-label="Next month"
                >
                  <ChevronRight className="size-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-7 gap-1 pb-1">
              {WEEKDAYS.map((day) => (
                <div
                  key={day}
                  className="pb-1 text-center text-[9.5px] font-semibold uppercase tracking-[0.08em] text-muted-foreground"
                >
                  {day}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1" role="grid" aria-label="Study calendar">
              {days.map((date, index) => {
                if (!date) {
                  return <div key={`empty-${index}`} aria-hidden="true" />;
                }
                const dateTasks = tasksByDate.get(date) ?? [];
                const dateExams = examsByDate.get(date) ?? [];
                const isToday = date === todayIso;
                const isSelected = date === selected;
                const dayNumber = Number(date.slice(8, 10));
                const openCount = dateTasks.filter((task) => !task.completed).length;
                const hasExam = dateExams.length > 0;

                return (
                  <button
                    key={date}
                    type="button"
                    role="gridcell"
                    onClick={() => setSelected(date)}
                    aria-selected={isSelected}
                    aria-label={`${parseIso(date).getDate()} ${MONTHS[month]}${dateTasks.length ? `, ${dateTasks.length} tasks` : ""}${hasExam ? ", exam" : ""}`}
                    className={cn(
                      "group relative flex min-h-[58px] flex-col items-center justify-start gap-1 rounded-xl border px-1 py-1.5 transition-colors sm:min-h-[72px]",
                      isSelected
                        ? "border-primary bg-primary-soft"
                        : "border-transparent hover:border-border hover:bg-muted/60",
                    )}
                  >
                    <span
                      className={cn(
                        "grid size-6 place-items-center rounded-full text-[11px] font-semibold transition-colors",
                        isToday
                          ? "bg-primary text-primary-foreground"
                          : isSelected
                            ? "text-primary"
                            : "text-foreground/80",
                      )}
                    >
                      {dayNumber}
                    </span>

                    {hasExam ? (
                      <span className="rounded-full bg-danger-soft px-1.5 py-[1px] text-[8px] font-bold uppercase tracking-[0.04em] text-danger">
                        Exam
                      </span>
                    ) : null}

                    <span className="flex flex-wrap items-center justify-center gap-0.5">
                      {dateTasks.slice(0, 4).map((task) => (
                        <span
                          key={task.id}
                          className={cn(
                            "size-1.5 rounded-full",
                            task.completed ? "bg-border" : kindStyles[task.kind].dot,
                          )}
                          aria-hidden="true"
                        />
                      ))}
                      {dateTasks.length > 4 ? (
                        <span className="text-[8px] font-semibold text-muted-foreground">
                          +{dateTasks.length - 4}
                        </span>
                      ) : null}
                    </span>

                    {dateTasks.length > 0 ? (
                      <span className="absolute bottom-1 right-1.5 text-[8px] font-semibold text-muted-foreground/70 sm:hidden">
                        {openCount}
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-3.5">
              {Object.entries(kindStyles).map(([key, style]) => (
                <span
                  key={key}
                  className="inline-flex items-center gap-1.5 text-[10px] text-muted-foreground"
                >
                  <span className={cn("size-1.5 rounded-full", style.dot)} aria-hidden="true" />
                  {style.label}
                </span>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <CardTitle>{prettyDate(selected)}</CardTitle>
                <CardDescription>
                  {selectedTasks.length + selectedExams.length === 0
                    ? "Nothing planned yet — a quiet day."
                    : `${selectedTasks.length} task${selectedTasks.length === 1 ? "" : "s"}${selectedExams.length ? ` · ${selectedExams.length} exam` : ""}`}
                </CardDescription>
              </div>
              <Button size="sm" onClick={openDialog}>
                <Plus className="size-3.5" aria-hidden="true" />
                Add task
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {selectedExams.map((exam) => (
              <div
                key={exam.id}
                className="mb-2 flex items-center gap-3 rounded-xl border border-danger/20 bg-danger-soft px-3 py-2.5"
              >
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-card text-danger">
                  <GraduationCap className="size-4" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[12px] font-semibold text-danger">{exam.title}</p>
                  <p className="text-[10px] text-danger/80">
                    {exam.subject} · {exam.time} · {exam.room}
                  </p>
                </div>
                <Badge variant="danger">
                  {({ Exam: t("Exam", "Εξέταση"), Test: t("Test", "Διαγώνισμα"), Oral: t("Oral", "Προφορική") } as const)[exam.type]}
                </Badge>
              </div>
            ))}

            {selectedTasks.length === 0 && selectedExams.length === 0 ? (
              <div className="flex flex-col items-center rounded-2xl border border-dashed border-border bg-background/40 px-6 py-9 text-center">
                <span className="grid size-11 place-items-center rounded-2xl bg-primary-soft text-primary">
                  <CalendarDays className="size-5" aria-hidden="true" />
                </span>
                <p className="mt-3 text-[12.5px] font-semibold">A clear day</p>
                <p className="mt-1 max-w-xs text-[11px] leading-relaxed text-muted-foreground">
                  Add homework, revision or a personal reminder to keep your week
                  balanced.
                </p>
                <Button variant="outline" size="sm" onClick={openDialog} className="mt-4">
                  <Plus className="size-3.5" aria-hidden="true" />
                  Plan something
                </Button>
              </div>
            ) : (
              <ul className="space-y-1.5">
                {selectedTasks.map((task) => {
                  const style = kindStyles[task.kind];
                  const Icon = style.icon;
                  return (
                    <li
                      key={task.id}
                      className={cn(
                        "group flex items-start gap-3 rounded-xl border border-border bg-background/50 px-3 py-2.5 transition-colors hover:bg-muted/50",
                        task.completed && "opacity-70",
                      )}
                    >
                      <span className="pt-0.5">
                        <Checkbox
                          id={`task-${task.id}`}
                          checked={task.completed}
                          onCheckedChange={(value) => toggleTask(task.id, value)}
                          label={`Mark ${task.title} as ${task.completed ? "incomplete" : "complete"}`}
                        />
                      </span>
                      <span className={cn("mt-0.5 grid size-7 shrink-0 place-items-center rounded-lg", style.chip)}>
                        <Icon className="size-3.5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p
                          className={cn(
                            "text-[12px] font-semibold",
                            task.completed && "text-muted-foreground line-through",
                          )}
                        >
                          {task.title}
                        </p>
                        <p className="mt-0.5 flex flex-wrap items-center gap-x-2 text-[10px] text-muted-foreground">
                          <span className="inline-flex items-center gap-1">
                            <Clock3 className="size-2.5" aria-hidden="true" />
                            {task.time} · {task.durationMinutes} min
                          </span>
                          <span>{task.subject}</span>
                        </p>
                      </div>
                      {task.completed ? (
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
                      ) : (
                        <button
                          type="button"
                          onClick={() => removeTask(task.id)}
                          aria-label={`Delete ${task.title}`}
                          className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-lg text-muted-foreground/50 opacity-0 transition-all hover:bg-danger-soft hover:text-danger focus-visible:opacity-100 group-hover:opacity-100"
                        >
                          <Trash2 className="size-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>

      <aside className="space-y-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle>This week</CardTitle>
            <CardDescription>
              {weekDates[0] && weekDates[6]
                ? `${prettyDate(weekDates[0])} – ${prettyDate(weekDates[6])}`
                : "Your current week"}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-xl border border-border bg-background/60 p-2.5 text-center">
                <p className="font-display text-[18px] font-bold">{weekOpen}</p>
                <p className="text-[9.5px] text-muted-foreground">Open</p>
              </div>
              <div className="rounded-xl border border-success/20 bg-success-soft p-2.5 text-center">
                <p className="font-display text-[18px] font-bold text-success">{weekDone}</p>
                <p className="text-[9.5px] text-success/80">Done</p>
              </div>
              <div className="rounded-xl border border-border bg-background/60 p-2.5 text-center">
                <p className="font-display text-[18px] font-bold">
                  {Math.round(weekMinutes / 60)}h
                </p>
                <p className="text-[9.5px] text-muted-foreground">Planned</p>
              </div>
            </div>

            <div className="space-y-1">
              {weekDates.map((date) => {
                const dayTasks = tasksByDate.get(date) ?? [];
                const isActive = date === selected;
                if (dayTasks.length === 0 && !isActive) return null;
                return (
                  <button
                    key={date}
                    type="button"
                    onClick={() => setSelected(date)}
                    className={cn(
                      "flex w-full items-center gap-2.5 rounded-lg px-2 py-1.5 text-left transition-colors",
                      isActive ? "bg-primary-soft" : "hover:bg-muted",
                    )}
                  >
                    <span
                      className={cn(
                        "w-14 shrink-0 text-[10px] font-semibold",
                        isActive ? "text-primary" : "text-muted-foreground",
                      )}
                    >
                      {prettyDate(date)}
                    </span>
                    <span className="flex flex-1 items-center gap-1 overflow-hidden">
                      {dayTasks.slice(0, 5).map((task) => (
                        <span
                          key={task.id}
                          className={cn(
                            "size-1.5 shrink-0 rounded-full",
                            task.completed ? "bg-border" : kindStyles[task.kind].dot,
                          )}
                          aria-hidden="true"
                        />
                      ))}
                    </span>
                    <span className="text-[9.5px] text-muted-foreground">
                      {dayTasks.filter((task) => !task.completed).length}
                    </span>
                    {isActive ? (
                      <ArrowRight className="size-3 text-primary" aria-hidden="true" />
                    ) : null}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 border-t border-border pt-3">
              <Button
                variant="outline"
                size="icon-sm"
                onClick={() => {
                  const date = parseIso(selected);
                  date.setDate(date.getDate() - 1);
                  setSelected(iso(date));
                  setCursor(date);
                }}
                aria-label="Previous day"
              >
                <ArrowLeft className="size-3.5" aria-hidden="true" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  const date = parseIso(selected);
                  date.setDate(date.getDate() + 1);
                  setSelected(iso(date));
                  setCursor(date);
                }}
                className="flex-1"
              >
                Next day
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2">
              <GraduationCap className="size-4 text-danger" aria-hidden="true" />
              Upcoming exams
            </CardTitle>
            <CardDescription>Tap a date to jump to it.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-1.5">
            {exams.length === 0 ? (
              <p className="py-4 text-center text-[11px] text-muted-foreground">
                No exams scheduled.
              </p>
            ) : (
              exams.map((exam) => {
                const date = exam.date.slice(0, 10);
                return (
                  <button
                    key={exam.id}
                    type="button"
                    onClick={() => {
                      setSelected(date);
                      setCursor(parseIso(date));
                    }}
                    className={cn(
                      "flex w-full items-center gap-2.5 rounded-xl border px-2.5 py-2 text-left transition-colors",
                      date === selected
                        ? "border-danger/30 bg-danger-soft"
                        : "border-transparent hover:bg-muted",
                    )}
                  >
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-danger-soft text-danger">
                      <GraduationCap className="size-3.5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[11.5px] font-semibold">
                        {exam.subject}
                      </span>
                      <span className="block truncate text-[9.5px] text-muted-foreground">
                        {prettyDate(date)} · {exam.time}
                      </span>
                    </span>
                    <span className="shrink-0 rounded-full bg-card px-1.5 py-0.5 text-[9px] font-bold text-danger">
                      {exam.daysToStudy}d
                    </span>
                  </button>
                );
              })
            )}
          </CardContent>
        </Card>

        <ToolDemoNotice>
          Tasks are saved in this browser only. No account sync in Phase 1 — your
          planner will move to your StudyAI account in a later phase.
        </ToolDemoNotice>
      </aside>

      <Dialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        title="Add to your planner"
        description={`Planning for ${prettyDate(selected)}.`}
        footer={
          <>
            <Button variant="ghost" onClick={() => setDialogOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" form="planner-task-form">
              <Plus className="size-4" aria-hidden="true" />
              Add task
            </Button>
          </>
        }
      >
        <form id="planner-task-form" onSubmit={submitTask} noValidate className="space-y-4">
          <Field label="Task title" htmlFor="task-title" error={errors.title}>
            <Input
              id="task-title"
              ref={titleRef}
              value={draft.title}
              onChange={(event) => {
                setDraft((current) => ({ ...current, title: event.target.value }));
                setErrors((current) => ({ ...current, title: undefined }));
              }}
              placeholder="e.g. Revise quadratic equations"
              maxLength={80}
            />
          </Field>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Subject" htmlFor="task-subject">
              <Select
                id="task-subject"
                value={draft.subject}
                onChange={(event) =>
                  setDraft((current) => ({ ...current, subject: event.target.value }))
                }
              >
                {SUBJECTS.map((subject) => (
                  <option key={subject} value={subject}>
                    {subject}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Type" htmlFor="task-kind">
              <Select
                id="task-kind"
                value={draft.kind}
                onChange={(event) =>
                  setDraft((current) => ({
                    ...current,
                    kind: event.target.value as PlanTask["kind"],
                  }))
                }
              >
                <option value="study">Study</option>
                <option value="homework">Homework</option>
                <option value="exam">Exam prep</option>
                <option value="personal">Personal</option>
              </Select>
            </Field>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Start time" htmlFor="task-time" error={errors.time}>
              <Input
                id="task-time"
                type="time"
                value={draft.time}
                onChange={(event) => {
                  setDraft((current) => ({ ...current, time: event.target.value }));
                  setErrors((current) => ({ ...current, time: undefined }));
                }}
              />
            </Field>
            <Field label="Duration" htmlFor="task-duration" error={errors.duration} hint="5–240 minutes">
              <Input
                id="task-duration"
                type="number"
                min={5}
                max={240}
                step={5}
                value={draft.durationMinutes}
                onChange={(event) => {
                  setDraft((current) => ({ ...current, durationMinutes: event.target.value }));
                  setErrors((current) => ({ ...current, duration: undefined }));
                }}
              />
            </Field>
          </div>
        </form>
      </Dialog>
    </div>
  );
}
