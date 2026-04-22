-- Run this in Supabase: SQL Editor → New query → Paste → Run.
-- Fixes 404 on GET /rest/v1/study_sets (table missing from your project).

-- ---------------------------------------------------------------------------
-- Tables
-- ---------------------------------------------------------------------------

create table if not exists public.study_sets (
    id serial primary key,
    created_at timestamptz not null default now(),
    name text,
    file_path text,
    file_name text,
    file_type text,
    made_with_dain boolean default false
);

create table if not exists public.study_materials (
    id uuid primary key,
    created_at timestamptz not null default now(),
    study_set integer not null references public.study_sets (id) on delete cascade
);

create table if not exists public.quiz_questions (
    id serial primary key,
    created_at timestamptz not null default now(),
    study_set integer references public.study_sets (id) on delete set null,
    question text not null,
    options text not null,
    answer text not null,
    category text not null,
    explanation text default '' not null,
    related_material text
);

create table if not exists public.category_scores (
    id serial primary key,
    created_at timestamptz not null default now(),
    category_name text not null unique,
    questions_right integer not null default 0,
    questions_solved integer not null default 0
);

create table if not exists public.study_set_scores (
    id integer primary key references public.study_sets (id) on delete cascade,
    created_at timestamptz not null default now(),
    questions_right integer not null default 0,
    questions_solved integer not null default 0
);

create table if not exists public.subjects (
    subject text primary key
);

create table if not exists public.categories (
    id serial primary key,
    created_at timestamptz not null default now(),
    name text not null unique,
    subject text references public.subjects (subject) on delete set null
);

-- ---------------------------------------------------------------------------
-- Row Level Security (client uses the anon key)
-- ---------------------------------------------------------------------------

alter table public.study_sets enable row level security;
alter table public.study_materials enable row level security;
alter table public.quiz_questions enable row level security;
alter table public.category_scores enable row level security;
alter table public.study_set_scores enable row level security;
alter table public.subjects enable row level security;
alter table public.categories enable row level security;

-- Permissive policies for local/hackathon use (tighten for production).
drop policy if exists "study_sets_all" on public.study_sets;
drop policy if exists "study_materials_all" on public.study_materials;
drop policy if exists "quiz_questions_all" on public.quiz_questions;
drop policy if exists "category_scores_all" on public.category_scores;
drop policy if exists "study_set_scores_all" on public.study_set_scores;
drop policy if exists "subjects_all" on public.subjects;
drop policy if exists "categories_all" on public.categories;

create policy "study_sets_all" on public.study_sets for all using (true) with check (true);
create policy "study_materials_all" on public.study_materials for all using (true) with check (true);
create policy "quiz_questions_all" on public.quiz_questions for all using (true) with check (true);
create policy "category_scores_all" on public.category_scores for all using (true) with check (true);
create policy "study_set_scores_all" on public.study_set_scores for all using (true) with check (true);
create policy "subjects_all" on public.subjects for all using (true) with check (true);
create policy "categories_all" on public.categories for all using (true) with check (true);

-- ---------------------------------------------------------------------------
-- Realtime (sidebar listens to study_sets)
-- ---------------------------------------------------------------------------

do $$
begin
    if not exists (
        select 1
        from pg_publication_tables
        where
            pubname = 'supabase_realtime'
            and schemaname = 'public'
            and tablename = 'study_sets'
    ) then
        alter publication supabase_realtime add table public.study_sets;
    end if;
end $$;

-- ---------------------------------------------------------------------------
-- Storage buckets used by the app
-- ---------------------------------------------------------------------------

-- study-materials: public=true so legacy /object/public/... links work; app also uses signed URLs.
insert into storage.buckets (id, name, public)
values
    ('study-materials', 'study-materials', true),
    ('files', 'files', false)
on conflict (id) do update set
    public = excluded.public,
    name = excluded.name;

-- Allow anon read/write on these buckets (adjust for production).
drop policy if exists "study_materials_objects_all" on storage.objects;
drop policy if exists "files_objects_all" on storage.objects;

create policy "study_materials_objects_all"
on storage.objects for all
using (bucket_id = 'study-materials')
with check (bucket_id = 'study-materials');

create policy "files_objects_all"
on storage.objects for all
using (bucket_id = 'files')
with check (bucket_id = 'files');
