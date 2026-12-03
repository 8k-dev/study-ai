# StudyAI — Phase 1

**Your Personal AI Learning Assistant.** A premium, responsive student learning
workspace built with Next.js App Router, TypeScript and Tailwind CSS.

> Phase 1 is a fully interactive **front-end demonstration**. Authentication,
> AI responses, summaries and quiz questions are sample content unless Supabase
> is configured. No data is sent to an AI service yet. See
> [Limitations](#limitations).

---

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Useful scripts:

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server (Turbopack) |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run typecheck` | TypeScript, no emit |
| `npm run lint` | ESLint (Next.js flat config) |

Node 20+ is recommended (built and tested with Node 22 and Next.js 16).

### Demo sign-in

On `/login`, select **Student** and press **Fill demo details**, or enter any
valid email with an 8+ character password. Demo mode stores only a local flag —
it is **not** secure authentication.

Explore:

- `/` — landing page (hero, features, how it works, schools, free access)
- `/login`, `/login/teacher`, `/login/admin`, `/login/school`
- `/register?code=ATHENS` — student invitation flow
- `/forgot-password`
- `/dashboard` — student home
- `/dashboard/tutor` — AI Tutor chat with sample replies
- `/dashboard/homework` — upload/typed homework with a guided explanation
- `/dashboard/quiz` — configurable demo quiz with scoring and explanations
- `/dashboard/summariser` — lesson summariser (text or file) with EN/EL output
- `/dashboard/flashcards` — flip cards, decks, shuffle and session results
- `/dashboard/planner` — month calendar, tasks, exams, checkboxes, persistence
- `/dashboard/settings` — profile, level/grade, curriculum, language, goals,
  notifications, theme and demo-data reset

---

## What is included

### Design system

- Apple-inspired minimalism: white/light grey surfaces, a refined blue accent,
  generous radii, soft layered shadows and restrained motion.
- Light and dark themes driven by CSS tokens and `next-themes` (class strategy).
- Inter (UI) and Plus Jakarta Sans (display) via `next/font`.
- Reusable primitives in `components/ui/`: Button, Card, Input/Textarea/Select/
  Field, Badge, Progress + ProgressRing, Avatar, Switch/Checkbox, Alert, Dialog,
  Skeleton, ThemeToggle and Reveal.
- Brand assets: `components/brand/logo.tsx`, `public/icon.svg`, `app/manifest.ts`.

### Landing page

Hero with the headline **“Your Personal AI Learning Assistant.”**, product
preview, six feature cards, a three-step “how it works”, school partnership
section, free student access, final CTA and footer — all responsive with a
mobile navigation menu.

### Authentication UI (Supabase-ready)

- Role switcher for student, teacher, admin and school-code entry.
- Validated login, invitation registration and password reset forms with
  loading, error and success states.
- Supabase browser client is used automatically when environment variables are
  present; otherwise the UI clearly labels demo mode.
- Staff sign-in screens state that staff workspaces arrive in Phase 2, and the
  demo session opens the student dashboard (no fake staff dashboards).

### Student dashboard

Sidebar (Learn / Organise / Account), sticky top bar, notifications menu, profile
menu with sign-out, and a mobile drawer plus a five-item bottom navigation bar.
The home page includes welcome hero, study streak, weekly progress chart, subject
progress, quick actions for all six tools, homework reminders, recent activity,
daily-goal ring, upcoming exams and a study tip.

### Study tools

| Tool | What works |
| --- | --- |
| AI Tutor | Threads, suggested prompts, message composition, typing indicator, restart, in-memory history, keyboard send |
| Homework Helper | Drag-and-drop photo/document upload, size/type validation, preview, typed question, subject/grade, loading skeleton, step-by-step sample explanation, copy |
| Quiz Generator | Subject/grade/difficulty/length/topic controls, demo question bank, progress, validation, scoring, per-question explanations, retake |
| Lesson Summariser | Text or file source, length/format/language options, key-term toggle, skeleton, EN/EL sample summaries, copy and download |
| Flashcards | Five decks (plus “All cards”), true 3D flip, keyboard controls, shuffle/restart, known/review tracking, completion summary |
| Study Planner | Month calendar with task/exam indicators, day selection, add-task dialog with validation, completion, deletion, weekly summary, exam list, localStorage persistence |

### Student profile & settings

Education level (Primary / Gymnasio / Lykeio), grade lists per level, Greek or
international curriculum, English/Greek app language, daily and weekly study
goals, notification preferences and theme. Profile changes update the sidebar and
dashboard immediately via the `StudentProvider` and persist in localStorage.

### Responsive & accessible

- Desktop sidebar; tablet/mobile drawer and bottom navigation.
- Semantic landmarks, skip link in the root layout, labelled icon buttons,
  visible focus rings, `aria-current`, `aria-pressed`, `aria-live` chat log and
  form error announcements.
- Respects `prefers-reduced-motion` for reveal animations.
- Lighthouse (desktop, production-style dev build): **100 accessibility**,
  **100 best practices** and **100 SEO** on the landing page and dashboard.

### Screenshots

Captured from the running app in light mode (dark-mode dashboard included) at
desktop/tablet width:

| Screen | Preview |
| --- | --- |
| Landing | ![Landing page](screenshots/landing.jpg) |
| Student login | ![Student login](screenshots/login.jpg) |
| Invitation registration | ![Registration](screenshots/register.jpg) |
| Dashboard | ![Dashboard](screenshots/dashboard.jpg) |
| Dashboard (dark) | ![Dashboard in dark mode](screenshots/dashboard-dark.jpg) |
| AI Tutor | ![AI Tutor](screenshots/tutor.jpg) |
| Homework Helper | ![Homework Helper](screenshots/homework.jpg) |
| Quiz Generator | ![Quiz Generator](screenshots/quiz.jpg) |
| Lesson Summariser | ![Lesson Summariser](screenshots/summariser.jpg) |
| Flashcards | ![Flashcards](screenshots/flashcards.jpg) |
| Study Planner | ![Study Planner](screenshots/planner.jpg) |
| Settings | ![Settings](screenshots/settings.jpg) |

---

## Project structure

```
app/
  (auth)/                  login, teacher, admin, school, register, forgot-password
  dashboard/               layout + home, tutor, homework, quiz, summariser,
                           flashcards, planner, settings
  globals.css              design tokens, themes, utilities
  layout.tsx               fonts, metadata, providers
  manifest.ts              PWA manifest
  not-found.tsx            404 page
  page.tsx                 landing page
components/
  auth/                    auth shell, role switcher, login/register/reset forms
  brand/                   logo
  dashboard/               shell, sidebar, topbar, mobile nav, home widgets
  landing/                 landing sections
  providers/               StudentProvider, ThemeProvider
  settings/                settings form
  study-tools/             interactive tool clients
  ui/                      reusable primitives
lib/
  constants.ts             education levels, grades, curricula, subjects…
  demo-auth.ts             demo session flag (localStorage)
  demo-data.ts             sample student, exams, homework, tasks, cards, quizzes
  supabase/                optional browser/server clients + config
  utils.ts                 cn, dates, initials, formatting
  validation.ts            form validators
types/                     shared TypeScript domain types
supabase/
  schema.sql               reference schema + RLS policies for Phase 2
public/                    icon, static assets
```

---

## Optional Supabase setup

Supabase is optional; without it the app runs in demo mode. To enable the
prepared authentication calls:

1. Create a Supabase project.
2. Copy `.env.example` to `.env.local` and fill in:

   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR-ANON-KEY
   ```

3. Run `supabase/schema.sql` in the Supabase SQL editor (reference only — it is
   not applied automatically).
4. Restart the dev server.

With credentials present, `/login`, `/register` and `/forgot-password` call the
Supabase auth API. **No middleware or session refresh is wired up yet**, the
dashboard is not protected, and student profile data still lives in
localStorage. Completing that is Phase 2 work.

---

## Limitations (Phase 1)

- **Demo authentication is not security.** It stores a localStorage flag and can
  be bypassed. Do not treat it as a real login.
- **No AI backend.** Tutor replies, homework explanations, summaries and quiz
  questions are pre-written sample content. Files are never uploaded or read.
- Dashboard data is sample data generated relative to today's date. Study
  minutes, streak and subject progress are illustrative.
- Profile, planner and homework ticks persist per browser via localStorage; there
  is no account sync, database persistence or multi-device support.
- Notifications are UI only — no emails, push notifications or scheduling.
- Teacher, admin and school workspaces are intentionally out of scope for Phase 1.
- No automated test suite yet; validation is manual across desktop and mobile
  breakpoints (Chromium-based browser).

---

## Phase 2 direction

Real Supabase auth + protected routes, profile tables and RLS, AI provider
integration with streaming responses, file parsing/OCR for homework and lesson
uploads, persisted planner and quiz history, and staff/school workspaces.
