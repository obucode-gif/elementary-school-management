# Project memory

## Product intent & audience

- Elementary School Management System for a single school in Ethiopia, Grades 1–4.
- Audience: school administrators/staff; usable on Android phones, tablets, and desktops (mobile-first).
- Built modules so far: layout/navigation/dashboard and Students; other modules (teachers, attendance, examinations, finance, library, etc.) still on sample data, to be connected one at a time to the user's existing Supabase project ("elementary-school-management") with the complete schema (profiles, roles, permissions, students, etc.).

## Brand personality & voice

- Professional, trustworthy, institutional; school-appropriate and welcoming.
- Voice: clear and functional; unconnected modules explicitly labeled demonstration-only (sample vs. "Live data" badges on dashboard cards).

## Visual design & UX direction

- Blue-and-white professional school theme; theme tokens in Tailwind config.
- Sidebar navigation with grouped links; slides in behind header menu button on mobile, persistent on tablet/desktop.
- Language switcher in top bar; choice persisted client-side.
- Students page: table with search, add/edit/delete via dialog form; responsive on phones.
- UI stack: Tailwind CSS + shadcn/ui + lucide-react icons; avoid extra UI/icon packages. Avoid progress-bar library chunks — use simple built-in bars.

## Decisions, constraints & rationale

- Stack: Next.js + React + TypeScript + Tailwind; `"use client"` directive required for client hooks in Server Component files.
- **Database pivot:** app should use only the user's existing "elementary-school-management" Supabase project. No new tables, no altering/deleting existing records; app adapts to the user's schema, not the reverse. Old empty Bolt `students` table abandoned, not migrated.
- **Connection architecture:** single shared Supabase JS client in `lib/supabase.ts`; all data access goes through it. Target project decided entirely by the connection settings file.
- **Settings do not survive environment resets:** the `.env` connection file (Project URL + public publishable key) was missing again after a session reset and was recreated by the assistant from user-provided values; build output was also rebuilt. Credentials must be re-entered by the user after resets — never hardcode keys in source; secret/service-role key must never appear in browser code.
- **⚠ Possible wrong project connected (latest turn):** the reachable database shows only a `students` table with 1 row — no profiles/roles/teachers/etc. Either the wired URL/key points at a newer/different project, or the user's full-schema project is elsewhere. Asked user to verify via Supabase dashboard Table Editor and send the correct Project URL + public key from "elementary-school-management" if mismatched.
- **Key format caveat:** user provided a newer "publishable" style key; live data reads are only partially tested (read of students succeeded via direct query). If pages error or show empty once on the right project, check legacy anon JWT vs. RLS blocking anon reads. (Note earlier `.supabase.co` vs `.supabase.com` URL confusion.)
- **Supabase Auth is required** (not yet built): email/password sign-in + sign-out; modules gated to signed-in staff. No mock logins, no credentials stored in the project. RLS assumptions will need revisiting for roles/permissions tables.
- Column-name mapping must happen per module before writing queries (user's schema differs from placeholder tables).
- Sample data for unconnected modules stays isolated and clearly labeled.

## Open questions & assumptions

- **Project identity:** confirm whether the currently connected database is the real "elementary-school-management" project (only `students` with 1 row visible) or a different one; if wrong, need corrected URL + public key.
- Column-name mapping: still need the user's schema (table list/column names) for each module as it's connected.
- Awaiting decision: should **all** pages require sign-in, or dashboard viewable unauthenticated with modules gated?
- Role-based access: DB has roles/permissions tables; exact admin-vs-teacher UI behavior not yet defined.
- Language persistence method (localStorage assumed) and whether Amharic/Afaan Oromo translations need native-speaker review.