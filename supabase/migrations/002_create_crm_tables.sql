-- 002_create_crm_tables.sql

-- Consultation Notes
CREATE TABLE IF NOT EXISTS public.consultation_notes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  consultation_id UUID NOT NULL REFERENCES public.consultations(id) ON DELETE CASCADE,
  author_id UUID NOT NULL REFERENCES public.profiles(id),
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.consultation_notes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "admins_all_notes" ON public.consultation_notes
  FOR ALL TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "viewers_read_notes" ON public.consultation_notes
  FOR SELECT TO authenticated
  USING (true);

CREATE INDEX idx_notes_consultation ON public.consultation_notes(consultation_id);
CREATE INDEX idx_notes_created ON public.consultation_notes(created_at DESC);

-- Consultation Follow-ups
CREATE TABLE IF NOT EXISTS public.consultation_followups (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  consultation_id UUID NOT NULL REFERENCES public.consultations(id) ON DELETE CASCADE,
  author_id UUID NOT NULL REFERENCES public.profiles(id),
  due_date TIMESTAMPTZ NOT NULL,
  description TEXT,
  completed BOOLEAN NOT NULL DEFAULT FALSE,
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.consultation_followups ENABLE ROW LEVEL SECURITY;

CREATE POLICY "admins_all_followups" ON public.consultation_followups
  FOR ALL TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "viewers_read_followups" ON public.consultation_followups
  FOR SELECT TO authenticated
  USING (true);

CREATE INDEX idx_followups_consultation ON public.consultation_followups(consultation_id);
CREATE INDEX idx_followups_due ON public.consultation_followups(due_date) WHERE NOT completed;

-- Activity Log
CREATE TABLE IF NOT EXISTS public.activity_log (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id),
  entity_type TEXT NOT NULL,   -- 'consultation', 'project', 'service', 'user'
  entity_id UUID NOT NULL,
  action TEXT NOT NULL,         -- 'created', 'updated', 'status_changed', 'note_added', 'followup_added', etc.
  details JSONB,               -- { old_status: 'new', new_status: 'contacted', ... }
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.activity_log ENABLE ROW LEVEL SECURITY;

CREATE POLICY "admins_read_activity" ON public.activity_log
  FOR SELECT TO authenticated
  USING (public.is_admin());

CREATE POLICY "admins_insert_activity" ON public.activity_log
  FOR INSERT TO authenticated
  WITH CHECK (public.is_admin());

CREATE INDEX idx_activity_entity ON public.activity_log(entity_type, entity_id);
CREATE INDEX idx_activity_created ON public.activity_log(created_at DESC);

-- Update consultations RLS: add authenticated admin policies
-- (Keep existing anonymous insert and service_role policies)
CREATE POLICY "admins_select_consultations" ON public.consultations
  FOR SELECT TO authenticated
  USING (public.is_admin());

CREATE POLICY "admins_update_consultations" ON public.consultations
  FOR UPDATE TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "viewers_select_consultations" ON public.consultations
  FOR SELECT TO authenticated
  USING (true);
