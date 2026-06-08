
CREATE TABLE public.admin_codes (
  code text PRIMARY KEY,
  used_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  used_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT ALL ON public.admin_codes TO service_role;

ALTER TABLE public.admin_codes ENABLE ROW LEVEL SECURITY;

-- No policies for anon/authenticated — only service role (via server functions) may access.

INSERT INTO public.admin_codes (code) VALUES ('1010'), ('1101'), ('1110'), ('0011');
