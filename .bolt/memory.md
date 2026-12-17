# Project memory

## Product intent & audience

- Elementary School Management System for a single school in Ethiopia, Grades 1–4.
- Audience: school administrators/staff; usable on Android phones, tablets, and desktops (mobile-first).
- Built modules so far: layout/navigation/dashboard and Students; other modules (teachers, attendance, examinations, finance, library, etc.) still on sample data, to be connected one at a time to the user's existing Supabase project ("elementary-school-management"), which has the complete schema (profiles, roles, permissions, students, etc.).

## Brand personality & voice

- Professional, trustworthy, institutional; school-appropriate and welcoming.
- Voice: clear and functional; unconnected modules explicitly labeled demonstration-only (sample vs. "Live data" badges on dashboard cards).

## Visual design & UX direction

- Blue-and-white professional school theme; theme tokens in Tailwind config.
- Sidebar navigation with grouped links; slides in behind header menu button on mobile, persistent on tablet/desktop.
- Language switcher in top bar; choice persisted client-side.
- Students page: table with search, add/edit/delete via dialog form; responsive on phones.
- UI stack: Tailwind CSS + shadcn/ui + lucide-react icons; avoid extra UI/icon packages. Avoid progress-bar library chunks (earlier build failure with experimental minifier) — use simple built-in bars.

## Decisions, constraints & rationale

- Stack: Next.js + React + TypeScript + Tailwind; `"use client"` directive required for client hooks in Server Component files.
- **Database pivot:** app uses only the user's existing "elementary-school-management" Supabase project. No new tables, no altering/deleting existing records; app adapts to the user's schema, not the reverse. Old empty Bolt `students` table abandoned, not migrated.
- **Connection architecture (verified by read-only inspection):** single shared Supabase JS client (`@supabase/supabase-js`) in `lib/supabase.ts`; all data access goes through it. No Bolt Database client or Bolt-specific DB code anywhere — target project is decided entirely by the connection settings file.
- **Settings do not survive environment resets:** the `.env` connection file (Project URL + public publishable key) was found missing again after a session reset; compiled build output was also wiped. Credentials must be re-provided/re-entered by the user each time this happens — never hardcode keys in source. The secret/service-role key must never appear in browser code.
- **Key format caveat:** user provided a newer "publishable" style key; live data reads are untested — if Students/dashboard error or show empty, check whether the legacy anon JWT is required or RLS blocks anon reads. (Also note the `.supabase.co` vs `.supabase.com` URL confusion from earlier.)
- **Supabase Auth is required** (not yet built): email/password sign-in + sign-out; modules gated to signed-in staff. No mock logins, no credentials stored anywhere in the project. RLS assumptions will need revisiting for roles/permissions tables.
- Column-name mapping must happen per module before writing queries (user's schema differs from placeholder tables).
- Sample data for unconnected modules stays isolated and clearly labeled.

## Open questions & assumptions

- **Restore connection:** user must re-send/re-enter the Project URL and public key so the settings file can be recreated; then rebuild and verify live data.
- Verify live data flow afterward: confirm publishable key works or whether legacy anon JWT is needed.
- Column-name mapping: still need a view of the user's schema (table list/column names or export) for each module as it's connected.
- Awaiting decision: should **all** pages require sign-in, or dashboard viewable unauthenticated with modules gated?
- Role-based access: DB has roles/permissions tables; exact admin-vs-teacher UI behavior not yet defined.
- Language persistence method (localStorage assumed) and whether Amharic/Afaan Oromo translations need native-speaker review.