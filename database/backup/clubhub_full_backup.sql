-- ClubHub (CLUBHUB-001) Full Database Backup Dump (Schema + RLS + KVKK + Sample Seed)
-- Generated for WBS 6.1.1 / Risk R-08 (Zero Personal User PII Included)

-- ============================================================================
-- ClubHub (CLUBHUB-001) â€” Initial 7-Table PostgreSQL Schema
-- WBS 2.2.1 â€” Commit #10 (Lead: MT)
-- Target: Supabase PostgreSQL (EU Region â€” eu-central-1, KVKK Compliant)
--
-- Tables (7 ILFs per Milestone 2 Â§3.2):
--   1. users
--   2. clubs
--   3. memberships
--   4. surveys (with flexible JSONB questions: mcq, rating, short_text)
--   5. survey_responses (with DB-level single-response unique constraint)
--   6. events
--   7. event_registrations (registration + post-event attendance checklist)
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Shared trigger helper to keep updated_at current
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- ----------------------------------------------------------------------------
-- 1. USERS (KVKK Data Minimization: only full_name, email, role, consent)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL CHECK (char_length(trim(full_name)) >= 2),
  email TEXT NOT NULL UNIQUE,
  role TEXT NOT NULL DEFAULT 'student' CHECK (role IN ('student', 'board_member', 'staff')),
  board_club_id UUID NULL,
  kvkk_consent BOOLEAN NOT NULL DEFAULT FALSE,
  kvkk_consent_at TIMESTAMPTZ NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

DROP TRIGGER IF EXISTS trg_users_updated_at ON public.users;
CREATE TRIGGER trg_users_updated_at
  BEFORE UPDATE ON public.users
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 2. CLUBS
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.clubs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE CHECK (char_length(trim(name)) >= 2),
  description TEXT NOT NULL,
  activity_areas TEXT[] NOT NULL DEFAULT '{}',
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_by UUID NULL REFERENCES public.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

DROP TRIGGER IF EXISTS trg_clubs_updated_at ON public.clubs;
CREATE TRIGGER trg_clubs_updated_at
  BEFORE UPDATE ON public.clubs
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Link board_member assignment on users -> clubs
ALTER TABLE public.users
  DROP CONSTRAINT IF EXISTS fk_users_board_club;

ALTER TABLE public.users
  ADD CONSTRAINT fk_users_board_club
  FOREIGN KEY (board_club_id) REFERENCES public.clubs(id) ON DELETE SET NULL;

-- ----------------------------------------------------------------------------
-- 3. MEMBERSHIPS
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.memberships (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  club_id UUID NOT NULL REFERENCES public.clubs(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'active', 'rejected', 'inactive')),
  applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  joined_at TIMESTAMPTZ NULL,
  reviewed_by UUID NULL REFERENCES public.users(id) ON DELETE SET NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT uq_memberships_club_user UNIQUE (club_id, user_id)
);

CREATE INDEX IF NOT EXISTS idx_memberships_club_status
  ON public.memberships (club_id, status);

CREATE INDEX IF NOT EXISTS idx_memberships_user
  ON public.memberships (user_id);

DROP TRIGGER IF EXISTS trg_memberships_updated_at ON public.memberships;
CREATE TRIGGER trg_memberships_updated_at
  BEFORE UPDATE ON public.memberships
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 4. SURVEYS (JSONB questions: mcq | rating | short_text)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.surveys (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  club_id UUID NOT NULL REFERENCES public.clubs(id) ON DELETE CASCADE,
  created_by UUID NULL REFERENCES public.users(id) ON DELETE SET NULL,
  title TEXT NOT NULL CHECK (char_length(trim(title)) >= 2),
  description TEXT NULL,
  is_anonymous BOOLEAN NOT NULL DEFAULT FALSE,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'closed')),
  questions JSONB NOT NULL DEFAULT '[]'::jsonb CHECK (jsonb_typeof(questions) = 'array'),
  published_at TIMESTAMPTZ NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_surveys_club_status
  ON public.surveys (club_id, status);

DROP TRIGGER IF EXISTS trg_surveys_updated_at ON public.surveys;
CREATE TRIGGER trg_surveys_updated_at
  BEFORE UPDATE ON public.surveys
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 5. SURVEY RESPONSES (DB-level single-response lock per student)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.survey_responses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  survey_id UUID NOT NULL REFERENCES public.surveys(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  answers JSONB NOT NULL DEFAULT '{}'::jsonb CHECK (jsonb_typeof(answers) = 'object'),
  submitted_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT uq_survey_responses_survey_user UNIQUE (survey_id, user_id)
);

CREATE INDEX IF NOT EXISTS idx_survey_responses_survey
  ON public.survey_responses (survey_id);

-- ----------------------------------------------------------------------------
-- 6. EVENTS (Direct club board creation â€” no approval workflow or room booking)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  club_id UUID NOT NULL REFERENCES public.clubs(id) ON DELETE CASCADE,
  created_by UUID NULL REFERENCES public.users(id) ON DELETE SET NULL,
  title TEXT NOT NULL CHECK (char_length(trim(title)) >= 2),
  event_date DATE NOT NULL,
  event_time TIME NOT NULL,
  location TEXT NOT NULL,
  description TEXT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_events_club_date
  ON public.events (club_id, event_date);

DROP TRIGGER IF EXISTS trg_events_updated_at ON public.events;
CREATE TRIGGER trg_events_updated_at
  BEFORE UPDATE ON public.events
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 7. EVENT REGISTRATIONS (One-click registration/cancel + attendance marking)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.event_registrations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id UUID NOT NULL REFERENCES public.events(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'registered' CHECK (status IN ('registered', 'cancelled')),
  attended BOOLEAN NOT NULL DEFAULT FALSE,
  registered_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT uq_event_registrations_event_user UNIQUE (event_id, user_id)
);

CREATE INDEX IF NOT EXISTS idx_event_registrations_event
  ON public.event_registrations (event_id, status);

CREATE INDEX IF NOT EXISTS idx_event_registrations_user
  ON public.event_registrations (user_id);

DROP TRIGGER IF EXISTS trg_event_registrations_updated_at ON public.event_registrations;
CREATE TRIGGER trg_event_registrations_updated_at
  BEFORE UPDATE ON public.event_registrations
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ============================================================================
-- ClubHub (CLUBHUB-001) â€” Row-Level Security (RLS) Policies & KVKK Deletion
-- WBS 2.2.1 â€” Commit #11 (Lead: MT)
-- Requires: database/001_initial_schema.sql
--
-- Enforces:
--   - AC5 / Risk R-06: 3-role isolation (student, board_member, staff)
--   - Club-level isolation: board_member accesses strictly their board_club_id
--   - AC7 / Risk R-04: KVKK data minimization & self-service account erasure
-- ============================================================================

-- ----------------------------------------------------------------------------
-- Helper functions (SECURITY DEFINER avoids recursive RLS lookup on public.users)
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.current_user_role()
RETURNS TEXT
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT role FROM public.users WHERE id = auth.uid();
$$;

CREATE OR REPLACE FUNCTION public.current_user_board_club_id()
RETURNS UUID
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT board_club_id FROM public.users WHERE id = auth.uid();
$$;

-- ----------------------------------------------------------------------------
-- Enable RLS on all 7 tables
-- ----------------------------------------------------------------------------
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.clubs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.memberships ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.surveys ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.survey_responses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.event_registrations ENABLE ROW LEVEL SECURITY;

-- ============================================================================
-- 1. USERS POLICIES
-- ============================================================================
DROP POLICY IF EXISTS users_select_self ON public.users;
CREATE POLICY users_select_self ON public.users
  FOR SELECT
  USING (id = auth.uid());

DROP POLICY IF EXISTS users_select_staff ON public.users;
CREATE POLICY users_select_staff ON public.users
  FOR SELECT
  USING (public.current_user_role() = 'staff');

DROP POLICY IF EXISTS users_select_board_own_club_members ON public.users;
CREATE POLICY users_select_board_own_club_members ON public.users
  FOR SELECT
  USING (
    public.current_user_role() = 'board_member'
    AND (
      EXISTS (
        SELECT 1 FROM public.memberships m
        WHERE m.user_id = public.users.id
          AND m.club_id = public.current_user_board_club_id()
      )
      OR EXISTS (
        SELECT 1
        FROM public.event_registrations er
        JOIN public.events e ON e.id = er.event_id
        WHERE er.user_id = public.users.id
          AND e.club_id = public.current_user_board_club_id()
      )
    )
  );

DROP POLICY IF EXISTS users_update_self_name_only ON public.users;
CREATE POLICY users_update_self_name_only ON public.users
  FOR UPDATE
  USING (id = auth.uid())
  WITH CHECK (
    id = auth.uid()
    AND role = public.current_user_role()
    AND board_club_id IS NOT DISTINCT FROM public.current_user_board_club_id()
  );

DROP POLICY IF EXISTS users_update_staff_role_assignment ON public.users;
CREATE POLICY users_update_staff_role_assignment ON public.users
  FOR UPDATE
  USING (public.current_user_role() = 'staff');

-- ============================================================================
-- 2. CLUBS POLICIES
-- ============================================================================
DROP POLICY IF EXISTS clubs_select_authenticated ON public.clubs;
CREATE POLICY clubs_select_authenticated ON public.clubs
  FOR SELECT
  USING (auth.uid() IS NOT NULL);

DROP POLICY IF EXISTS clubs_manage_staff_only ON public.clubs;
CREATE POLICY clubs_manage_staff_only ON public.clubs
  FOR ALL
  USING (public.current_user_role() = 'staff')
  WITH CHECK (public.current_user_role() = 'staff');

-- ============================================================================
-- 3. MEMBERSHIPS POLICIES
-- ============================================================================
DROP POLICY IF EXISTS memberships_select_own ON public.memberships;
CREATE POLICY memberships_select_own ON public.memberships
  FOR SELECT
  USING (user_id = auth.uid());

DROP POLICY IF EXISTS memberships_insert_own_pending ON public.memberships;
CREATE POLICY memberships_insert_own_pending ON public.memberships
  FOR INSERT
  WITH CHECK (
    user_id = auth.uid()
    AND status = 'pending'
    AND joined_at IS NULL
  );

DROP POLICY IF EXISTS memberships_board_own_club ON public.memberships;
CREATE POLICY memberships_board_own_club ON public.memberships
  FOR SELECT
  USING (
    public.current_user_role() = 'board_member'
    AND club_id = public.current_user_board_club_id()
  );

DROP POLICY IF EXISTS memberships_board_update_own_club ON public.memberships;
CREATE POLICY memberships_board_update_own_club ON public.memberships
  FOR UPDATE
  USING (
    public.current_user_role() = 'board_member'
    AND club_id = public.current_user_board_club_id()
  )
  WITH CHECK (
    public.current_user_role() = 'board_member'
    AND club_id = public.current_user_board_club_id()
  );

DROP POLICY IF EXISTS memberships_select_staff ON public.memberships;
CREATE POLICY memberships_select_staff ON public.memberships
  FOR SELECT
  USING (public.current_user_role() = 'staff');

-- ============================================================================
-- 4. SURVEYS POLICIES
-- ============================================================================
DROP POLICY IF EXISTS surveys_select_published ON public.surveys;
CREATE POLICY surveys_select_published ON public.surveys
  FOR SELECT
  USING (auth.uid() IS NOT NULL AND status = 'published');

DROP POLICY IF EXISTS surveys_manage_board_own_club ON public.surveys;
CREATE POLICY surveys_manage_board_own_club ON public.surveys
  FOR ALL
  USING (
    public.current_user_role() = 'board_member'
    AND club_id = public.current_user_board_club_id()
  )
  WITH CHECK (
    public.current_user_role() = 'board_member'
    AND club_id = public.current_user_board_club_id()
  );

DROP POLICY IF EXISTS surveys_select_staff ON public.surveys;
CREATE POLICY surveys_select_staff ON public.surveys
  FOR SELECT
  USING (public.current_user_role() = 'staff');

-- ============================================================================
-- 5. SURVEY RESPONSES POLICIES
-- ============================================================================
DROP POLICY IF EXISTS survey_responses_select_own ON public.survey_responses;
CREATE POLICY survey_responses_select_own ON public.survey_responses
  FOR SELECT
  USING (user_id = auth.uid());

DROP POLICY IF EXISTS survey_responses_insert_published_once ON public.survey_responses;
CREATE POLICY survey_responses_insert_published_once ON public.survey_responses
  FOR INSERT
  WITH CHECK (
    user_id = auth.uid()
    AND EXISTS (
      SELECT 1 FROM public.surveys s
      WHERE s.id = survey_id
        AND s.status = 'published'
    )
  );

DROP POLICY IF EXISTS survey_responses_select_board_own_club ON public.survey_responses;
CREATE POLICY survey_responses_select_board_own_club ON public.survey_responses
  FOR SELECT
  USING (
    public.current_user_role() = 'board_member'
    AND EXISTS (
      SELECT 1 FROM public.surveys s
      WHERE s.id = survey_responses.survey_id
        AND s.club_id = public.current_user_board_club_id()
    )
  );

DROP POLICY IF EXISTS survey_responses_select_staff ON public.survey_responses;
CREATE POLICY survey_responses_select_staff ON public.survey_responses
  FOR SELECT
  USING (public.current_user_role() = 'staff');

-- ============================================================================
-- 6. EVENTS POLICIES
-- ============================================================================
DROP POLICY IF EXISTS events_select_authenticated ON public.events;
CREATE POLICY events_select_authenticated ON public.events
  FOR SELECT
  USING (auth.uid() IS NOT NULL);

DROP POLICY IF EXISTS events_manage_board_own_club ON public.events;
CREATE POLICY events_manage_board_own_club ON public.events
  FOR ALL
  USING (
    public.current_user_role() = 'board_member'
    AND club_id = public.current_user_board_club_id()
  )
  WITH CHECK (
    public.current_user_role() = 'board_member'
    AND club_id = public.current_user_board_club_id()
  );

-- ============================================================================
-- 7. EVENT REGISTRATIONS POLICIES
-- ============================================================================
DROP POLICY IF EXISTS event_registrations_select_own ON public.event_registrations;
CREATE POLICY event_registrations_select_own ON public.event_registrations
  FOR SELECT
  USING (user_id = auth.uid());

DROP POLICY IF EXISTS event_registrations_insert_own ON public.event_registrations;
CREATE POLICY event_registrations_insert_own ON public.event_registrations
  FOR INSERT
  WITH CHECK (
    user_id = auth.uid()
    AND status = 'registered'
    AND attended = FALSE
  );

DROP POLICY IF EXISTS event_registrations_update_own_cancel ON public.event_registrations;
CREATE POLICY event_registrations_update_own_cancel ON public.event_registrations
  FOR UPDATE
  USING (user_id = auth.uid())
  WITH CHECK (
    user_id = auth.uid()
    AND status IN ('registered', 'cancelled')
  );

DROP POLICY IF EXISTS event_registrations_board_own_club ON public.event_registrations;
CREATE POLICY event_registrations_board_own_club ON public.event_registrations
  FOR SELECT
  USING (
    public.current_user_role() = 'board_member'
    AND EXISTS (
      SELECT 1 FROM public.events e
      WHERE e.id = event_registrations.event_id
        AND e.club_id = public.current_user_board_club_id()
    )
  );

DROP POLICY IF EXISTS event_registrations_board_mark_attendance ON public.event_registrations;
CREATE POLICY event_registrations_board_mark_attendance ON public.event_registrations
  FOR UPDATE
  USING (
    public.current_user_role() = 'board_member'
    AND EXISTS (
      SELECT 1 FROM public.events e
      WHERE e.id = event_registrations.event_id
        AND e.club_id = public.current_user_board_club_id()
    )
  )
  WITH CHECK (
    public.current_user_role() = 'board_member'
    AND EXISTS (
      SELECT 1 FROM public.events e
      WHERE e.id = event_registrations.event_id
        AND e.club_id = public.current_user_board_club_id()
    )
  );

DROP POLICY IF EXISTS event_registrations_select_staff ON public.event_registrations;
CREATE POLICY event_registrations_select_staff ON public.event_registrations
  FOR SELECT
  USING (public.current_user_role() = 'staff');

-- ============================================================================
-- KVKK SELF-SERVICE ACCOUNT & PERSONAL DATA DELETION FUNCTION (AC7 / Risk R-04)
-- Called by backend DELETE /api/auth/account (WBS 3.2.1 Commit #18) before
-- removing the auth.users record via Supabase Admin Auth API.
-- ============================================================================
CREATE OR REPLACE FUNCTION public.erase_user_personal_data(target_user_id UUID)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  -- 1. Remove user's personal activity records
  DELETE FROM public.event_registrations WHERE user_id = target_user_id;
  DELETE FROM public.memberships WHERE user_id = target_user_id;
  DELETE FROM public.survey_responses WHERE user_id = target_user_id;

  -- 2. Detach creator/reviewer audit FKs without deleting club content
  UPDATE public.clubs SET created_by = NULL WHERE created_by = target_user_id;
  UPDATE public.memberships SET reviewed_by = NULL WHERE reviewed_by = target_user_id;
  UPDATE public.surveys SET created_by = NULL WHERE created_by = target_user_id;
  UPDATE public.events SET created_by = NULL WHERE created_by = target_user_id;

  -- 3. Erase personal profile record (full_name, email, kvkk_consent)
  DELETE FROM public.users WHERE id = target_user_id;
END;
$$;

-- ============================================================================
-- ClubHub (CLUBHUB-001) â€” Sample Campus Clubs Seed Data
-- WBS 4.1.1 â€” Commit #22 (Lead: MT)
-- Idempotent seed script for staging/demo testing and Turkish UTF-8 checks.
-- ============================================================================

INSERT INTO public.clubs (name, description, activity_areas, is_active)
VALUES
  (
    'YazÄ±lÄ±m ve Yapay Zeka KulÃ¼bÃ¼',
    'HaftalÄ±k kodlama atÃ¶lyeleri, aÃ§Ä±k kaynak projeleri ve yapay zeka seminerleri dÃ¼zenleyen Ã¶ÄŸrenci topluluÄŸu.',
    ARRAY['Web GeliÅŸtirme', 'Yapay Zeka', 'AÃ§Ä±k Kaynak'],
    TRUE
  ),
  (
    'Robotik ve Otomasyon KulÃ¼bÃ¼',
    'GÃ¶mÃ¼lÃ¼ sistemler, otonom araÃ§lar ve ulusal robotik yarÄ±ÅŸmalarÄ± iÃ§in takÄ±m Ã§alÄ±ÅŸmalarÄ± yÃ¼rÃ¼ten mÃ¼hendislik kulÃ¼bÃ¼.',
    ARRAY['GÃ¶mÃ¼lÃ¼ Sistemler', 'IoT', 'DonanÄ±m'],
    TRUE
  ),
  (
    'FotoÄŸrafÃ§Ä±lÄ±k ve GÃ¶rsel Sanatlar KulÃ¼bÃ¼',
    'KampÃ¼s iÃ§i fotoÄŸraf yÃ¼rÃ¼yÃ¼ÅŸleri, dÃ¶nem sonu sergileri ve temel gÃ¶rsel tasarÄ±m eÄŸitimleri dÃ¼zenler.',
    ARRAY['FotoÄŸrafÃ§Ä±lÄ±k', 'Sergi', 'TasarÄ±m'],
    TRUE
  ),
  (
    'GiriÅŸimcilik ve Kariyer KulÃ¼bÃ¼',
    'SektÃ¶r profesyonelleriyle sÃ¶yleÅŸiler, CV atÃ¶lyeleri ve Ã¶ÄŸrenci giriÅŸimcilik etkinlikleri organize eder.',
    ARRAY['GiriÅŸimcilik', 'Kariyer', 'Mentorluk'],
    TRUE
  ),
  (
    'DoÄŸa SporlarÄ± ve Gezi KulÃ¼bÃ¼',
    'Hafta sonu doÄŸa yÃ¼rÃ¼yÃ¼ÅŸleri, sÃ¼rdÃ¼rÃ¼lebilir Ã§evre etkinlikleri ve kamp organizasyonlarÄ± gerÃ§ekleÅŸtirir.',
    ARRAY['Trekking', 'KampÃ§Ä±lÄ±k', 'Ã‡evre'],
    TRUE
  )
ON CONFLICT (name) DO NOTHING;
