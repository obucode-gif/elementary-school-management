/*
# Create students table (single-tenant, no auth)

1. Plain-English explanation
This migration creates the first real database table for the school
management system: a `students` table that stores one row per enrolled
student at the school (grades 1-4). The Students page and the dashboard
will read from and write to this table. The app has no sign-in screen, so
everyone using the app is treated as a trusted school-staff member and
shares the same data.

2. New Tables
- `students`
  - `id` (uuid, primary key, auto-generated)
  - `first_name` (text, required) — student's given name
  - `last_name` (text, required) — student's family name
  - `gender` (text, required, constrained to 'male' or 'female')
  - `date_of_birth` (date, optional)
  - `grade` (integer, required, constrained to 1-4)
  - `section` (text, optional) — classroom section, e.g. 'A'
  - `parent_name` (text, optional) — parent/guardian full name
  - `parent_phone` (text, optional) — parent/guardian phone number
  - `address` (text, optional)
  - `notes` (text, optional) — free-form remarks
  - `enrolled_at` (date, defaults to today) — enrollment date
  - `created_at` (timestamp, auto) — when the record was created
  - `updated_at` (timestamp, auto) — when the record was last changed

3. Modified Tables
None — this is the first table in the project.

4. Security changes
- Row Level Security (RLS) is ENABLED on `students`.
- Because the app intentionally has no sign-in, all four CRUD policies
  allow access `TO anon, authenticated` (the data is intentionally shared
  within the school's single installation; there is no per-user ownership).
- SELECT, INSERT, UPDATE, DELETE are granted to `anon` and `authenticated`
  so the browser app (anon key) can manage students through the Data API.

5. Important notes
- The `gender` and `grade` check constraints keep bad values out of the
  database even if the UI misses them.
- An index on `grade` keeps per-grade dashboard counts fast.
*/

CREATE TABLE IF NOT EXISTS students (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name text NOT NULL,
  last_name text NOT NULL,
  gender text NOT NULL CHECK (gender IN ('male', 'female')),
  date_of_birth date,
  grade integer NOT NULL CHECK (grade >= 1 AND grade <= 4),
  section text,
  parent_name text,
  parent_phone text,
  address text,
  notes text,
  enrolled_at date NOT NULL DEFAULT CURRENT_DATE,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS students_grade_idx ON students (grade);

ALTER TABLE students ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON students TO anon, authenticated;

DROP POLICY IF EXISTS "students_select" ON students;
CREATE POLICY "students_select" ON students
FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "students_insert" ON students;
CREATE POLICY "students_insert" ON students
FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "students_update" ON students;
CREATE POLICY "students_update" ON students
FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "students_delete" ON students;
CREATE POLICY "students_delete" ON students
FOR DELETE TO anon, authenticated USING (true);
