CREATE TABLE public.monthly_plans (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  plan_month date NOT NULL,
  focus text NOT NULL DEFAULT '',
  goals text[] NOT NULL DEFAULT '{}'::text[],
  reminders_enabled boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT monthly_plans_user_month_key UNIQUE (user_id, plan_month)
);
CREATE INDEX monthly_plans_user_month_idx ON public.monthly_plans (user_id, plan_month DESC);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.monthly_plans TO authenticated;
GRANT ALL ON public.monthly_plans TO service_role;
ALTER TABLE public.monthly_plans ENABLE ROW LEVEL SECURITY;
CREATE POLICY "People can read their own monthly plans" ON public.monthly_plans FOR SELECT TO authenticated USING (user_id = (select auth.uid()));
CREATE POLICY "People can create their own monthly plans" ON public.monthly_plans FOR INSERT TO authenticated WITH CHECK (user_id = (select auth.uid()));
CREATE POLICY "People can update their own monthly plans" ON public.monthly_plans FOR UPDATE TO authenticated USING (user_id = (select auth.uid())) WITH CHECK (user_id = (select auth.uid()));
CREATE POLICY "People can delete their own monthly plans" ON public.monthly_plans FOR DELETE TO authenticated USING (user_id = (select auth.uid()));
CREATE TRIGGER monthly_plans_touch_updated_at BEFORE UPDATE ON public.monthly_plans FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

CREATE TABLE public.evidence_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  title text NOT NULL,
  note text NOT NULL DEFAULT '',
  file_path text NOT NULL,
  file_name text NOT NULL,
  mime_type text NOT NULL,
  evidence_date date NOT NULL DEFAULT CURRENT_DATE,
  journal_entry_id uuid REFERENCES public.journal_entries(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX evidence_items_user_date_idx ON public.evidence_items (user_id, evidence_date DESC);
CREATE INDEX evidence_items_journal_entry_id_idx ON public.evidence_items (journal_entry_id);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.evidence_items TO authenticated;
GRANT ALL ON public.evidence_items TO service_role;
ALTER TABLE public.evidence_items ENABLE ROW LEVEL SECURITY;
CREATE POLICY "People can read their own evidence" ON public.evidence_items FOR SELECT TO authenticated USING (user_id = (select auth.uid()));
CREATE POLICY "People can add their own evidence" ON public.evidence_items FOR INSERT TO authenticated WITH CHECK (user_id = (select auth.uid()));
CREATE POLICY "People can update their own evidence" ON public.evidence_items FOR UPDATE TO authenticated USING (user_id = (select auth.uid())) WITH CHECK (user_id = (select auth.uid()));
CREATE POLICY "People can delete their own evidence" ON public.evidence_items FOR DELETE TO authenticated USING (user_id = (select auth.uid()));