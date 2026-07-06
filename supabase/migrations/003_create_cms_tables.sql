-- 003_create_cms_tables.sql

-- Projects table
DROP TABLE IF EXISTS public.projects CASCADE;

CREATE TABLE IF NOT EXISTS public.projects (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('Residential', 'Commercial', 'Workplaces')),
  year TEXT NOT NULL,
  location TEXT NOT NULL,
  summary TEXT NOT NULL,
  hero_text TEXT,
  description TEXT,
  image_url TEXT,
  gallery_images JSONB DEFAULT '[]'::jsonb,
  tags TEXT[] DEFAULT '{}',
  process_phases JSONB DEFAULT '[]'::jsonb,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;

-- Admins can do everything
CREATE POLICY "admins_all_projects" ON public.projects
  FOR ALL TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- Public can read published projects (for marketing site to fetch from Supabase)
CREATE POLICY "public_read_published_projects" ON public.projects
  FOR SELECT TO anon
  USING (status = 'published');

CREATE INDEX idx_projects_status ON public.projects(status);
CREATE INDEX idx_projects_sort ON public.projects(sort_order);
CREATE INDEX idx_projects_slug ON public.projects(slug);

-- Updated timestamp trigger
CREATE TRIGGER projects_updated_at
  BEFORE UPDATE ON public.projects
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

-- Services table
DROP TABLE IF EXISTS public.services CASCADE;

CREATE TABLE IF NOT EXISTS public.services (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  icon TEXT,
  details TEXT[] DEFAULT '{}',
  sort_order INTEGER DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;

CREATE POLICY "admins_all_services" ON public.services
  FOR ALL TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "public_read_active_services" ON public.services
  FOR SELECT TO anon
  USING (is_active = TRUE);

CREATE INDEX idx_services_sort ON public.services(sort_order);

CREATE TRIGGER services_updated_at
  BEFORE UPDATE ON public.services
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

-- Storage policies for project images
-- (Assumes 'media' bucket already exists from marketing site setup)
CREATE POLICY "admins_upload_media" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'media' AND public.is_admin());

CREATE POLICY "admins_update_media" ON storage.objects
  FOR UPDATE TO authenticated
  USING (bucket_id = 'media' AND public.is_admin());

CREATE POLICY "admins_delete_media" ON storage.objects
  FOR DELETE TO authenticated
  USING (bucket_id = 'media' AND public.is_admin());
