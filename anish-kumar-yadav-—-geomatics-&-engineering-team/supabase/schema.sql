-- ====================================================================
-- Anish Kumar Yadav — Geomatics & Engineering Team Portfolio Schema
-- Database: Supabase PostgreSQL
-- ====================================================================

-- 1. Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. CREATE TABLES

-- A. Admin Users Table (Links to auth.users)
CREATE TABLE IF NOT EXISTS public.admin_users (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT NOT NULL UNIQUE,
    role TEXT DEFAULT 'administrator',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- B. Site Settings & Profile Content Table
CREATE TABLE IF NOT EXISTS public.site_settings (
    id TEXT PRIMARY KEY DEFAULT 'default_settings',
    owner_name TEXT NOT NULL DEFAULT 'Anish Kumar Yadav',
    owner_title TEXT NOT NULL DEFAULT 'Student (Sub. Engineer)',
    owner_future_title TEXT NOT NULL DEFAULT 'Future Geomatics Engineer',
    owner_dob DATE DEFAULT '2006-04-23',
    owner_dob_public BOOLEAN DEFAULT FALSE,
    owner_phone TEXT NOT NULL DEFAULT '+977 9845002168',
    owner_email TEXT NOT NULL DEFAULT 'anish02210156z@gmail.com',
    owner_address TEXT NOT NULL DEFAULT 'MCPW+954, Bharatpur 44200, Nepal',
    owner_facebook TEXT NOT NULL DEFAULT 'https://www.facebook.com/share/1PhwZrgjsr/',
    owner_whatsapp TEXT NOT NULL DEFAULT 'https://wa.me/9779845002168',
    owner_avatar_url TEXT DEFAULT '',
    hero_intro TEXT NOT NULL DEFAULT 'Passionate sub-engineer specializing in spatial data, land surveying, GIS mapping, and civil technology. Building the foundation for modern infrastructure and digital mapping in Nepal.',
    about_vision_text TEXT NOT NULL DEFAULT 'Dedicated to pushing boundaries in Geomatics Engineering through advanced field surveying, UAV photogrammetry, satellite remote sensing, and precision spatial analysis.',
    theme_accent_color TEXT DEFAULT 'cyan',
    theme_bg_color TEXT DEFAULT 'navy',
    heading_font TEXT DEFAULT 'Space Grotesk',
    body_font TEXT DEFAULT 'Inter',
    animation_intensity TEXT DEFAULT 'normal',
    section_visibility JSONB DEFAULT '{"about": true, "vision": true, "team": true, "resources": true, "contact": true}'::jsonb,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- C. Team Members Table
CREATE TABLE IF NOT EXISTS public.team_members (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    role TEXT NOT NULL,
    future_work TEXT DEFAULT '',
    phone TEXT NOT NULL,
    facebook TEXT NOT NULL,
    whatsapp TEXT NOT NULL,
    avatar_url TEXT DEFAULT '',
    bio TEXT DEFAULT '',
    order_index INT DEFAULT 0,
    is_visible BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- D. Resources Table (Notes, PDFs, Books, Articles)
CREATE TABLE IF NOT EXISTS public.resources (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    category TEXT NOT NULL CHECK (category IN ('Notes', 'PDFs', 'Books', 'Articles')),
    file_url TEXT DEFAULT '',
    file_name TEXT DEFAULT '',
    file_type TEXT DEFAULT 'pdf',
    file_size TEXT DEFAULT '1.2 MB',
    visibility TEXT NOT NULL DEFAULT 'public' CHECK (visibility IN ('public', 'admin')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- E. Contact Messages Table (Private submissions)
CREATE TABLE IF NOT EXISTS public.contact_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    subject TEXT DEFAULT 'General Inquiry',
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ====================================================================
-- 3. HELPER SECURITY FUNCTION: is_admin()
-- ====================================================================

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.admin_users
    WHERE id = auth.uid()
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ====================================================================
-- 4. ROW LEVEL SECURITY (RLS) POLICIES
-- ====================================================================

-- Enable RLS on all tables
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.team_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

-- A. Policies for admin_users
CREATE POLICY "Admins can view admin_users list"
  ON public.admin_users FOR SELECT
  USING (is_admin());

CREATE POLICY "Admins can modify admin_users"
  ON public.admin_users FOR ALL
  USING (is_admin());

-- B. Policies for site_settings
CREATE POLICY "Public can view site settings"
  ON public.site_settings FOR SELECT
  USING (true);

CREATE POLICY "Only admins can update site settings"
  ON public.site_settings FOR ALL
  USING (is_admin());

-- C. Policies for team_members
CREATE POLICY "Public can view visible team members"
  ON public.team_members FOR SELECT
  USING (is_visible = true OR is_admin());

CREATE POLICY "Only admins can insert team members"
  ON public.team_members FOR INSERT
  WITH CHECK (is_admin());

CREATE POLICY "Only admins can update team members"
  ON public.team_members FOR UPDATE
  USING (is_admin());

CREATE POLICY "Only admins can delete team members"
  ON public.team_members FOR DELETE
  USING (is_admin());

-- D. Policies for resources
CREATE POLICY "Public can view public resources"
  ON public.resources FOR SELECT
  USING (visibility = 'public' OR is_admin());

CREATE POLICY "Only admins can manage resources"
  ON public.resources FOR ALL
  USING (is_admin());

-- E. Policies for contact_messages
CREATE POLICY "Anyone can submit a contact message"
  ON public.contact_messages FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Only admins can view contact messages"
  ON public.contact_messages FOR SELECT
  USING (is_admin());

CREATE POLICY "Only admins can update contact messages"
  ON public.contact_messages FOR UPDATE
  USING (is_admin());

CREATE POLICY "Only admins can delete contact messages"
  ON public.contact_messages FOR DELETE
  USING (is_admin());

-- ====================================================================
-- 5. SUPABASE STORAGE BUCKET POLICIES (portfolio-media)
-- ====================================================================

-- Run these storage commands in your Supabase SQL Editor if storage is initialized:

INSERT INTO storage.buckets (id, name, public) 
VALUES ('portfolio-media', 'portfolio-media', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public Media Read Access"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'portfolio-media');

CREATE POLICY "Admin Media Insert Access"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'portfolio-media' AND is_admin());

CREATE POLICY "Admin Media Update Access"
  ON storage.objects FOR UPDATE
  USING (bucket_id = 'portfolio-media' AND is_admin());

CREATE POLICY "Admin Media Delete Access"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'portfolio-media' AND is_admin());

-- ====================================================================
-- 6. INITIAL SEED DATA
-- ====================================================================

-- Insert default site settings
INSERT INTO public.site_settings (
    id, owner_name, owner_title, owner_future_title, owner_dob, owner_dob_public,
    owner_phone, owner_email, owner_address, owner_facebook, owner_whatsapp,
    hero_intro, about_vision_text
) VALUES (
    'default_settings',
    'Anish Kumar Yadav',
    'Student (Sub. Engineer)',
    'Future Geomatics Engineer',
    '2006-04-23',
    false,
    '+977 9845002168',
    'anish02210156z@gmail.com',
    'MCPW+954, Bharatpur 44200, Nepal',
    'https://www.facebook.com/share/1PhwZrgjsr/',
    'https://wa.me/9779845002168',
    'Passionate engineering student specializing in spatial data acquisition, land surveying, GIS technology, and civil engineering principles. Aspiring to lead precision mapping initiatives in Nepal.',
    'Focused on mastering total station surveying, satellite remote sensing, photogrammetry, and CAD drafting. Aiming to bridge physical topography with digital spatial intelligence for infrastructure development.'
) ON CONFLICT (id) DO NOTHING;

-- Insert 6 Team Members
INSERT INTO public.team_members (name, role, future_work, phone, facebook, whatsapp, order_index) VALUES
('Krishana Kumar Sah', 'Sub. Engineer', '', '+977 9744369856', 'https://www.facebook.com/share/18yXsyGXeV/', 'https://wa.me/9779744369856', 1),
('Dhiraj Kumar Thakur', 'Sub. Engineer', '', '+977 9709469411', 'https://www.facebook.com/share/1Bubx1t2yP/', 'https://wa.me/9779709469411', 2),
('Umesh Kumar Chaudhary', 'Sub. Engineer', '', '+977 9821178753', 'https://www.facebook.com/share/1KorsnMcex/', 'https://wa.me/9779821178753', 3),
('Aman Kumar Shah', 'Sub. Engineer', 'Businessman / Mobile Shop Owner', '+977 9819686063', 'https://www.facebook.com/share/1Q2m1uxPjW/', 'https://wa.me/9779819686063', 4),
('Bijay Ray', 'Civil Engineer', '', '+977 9821815705', 'https://www.facebook.com/share/1Cw9p2DMFE/', 'https://wa.me/9779821815705', 5),
('Manish Kumar Yadav', 'Biologist', '', '+977 9820043345', 'https://www.facebook.com/share/1DCikYTvkS/', 'https://wa.me/9779820043345', 6)
ON CONFLICT DO NOTHING;

-- Insert Sample Geomatics Engineering Resources
INSERT INTO public.resources (title, description, category, file_url, file_type, file_size, visibility) VALUES
('Fundamentals of Surveying & Levelling', 'Comprehensive study notes on plane surveying, differential levelling, and field procedures.', 'Notes', 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', 'pdf', '2.4 MB', 'public'),
('Geographic Information Systems (GIS) Guide', 'Introduction to vector & raster data formats, QGIS workflows, and coordinate projection systems.', 'Books', 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', 'pdf', '5.1 MB', 'public'),
('Total Station Field Operations Manual', 'Step-by-step practical guide for total station setup, backsight orientation, and topographic mapping.', 'PDFs', 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', 'pdf', '3.8 MB', 'public'),
('Modern Geomatics in Civil Engineering', 'Technical research article on UAV photogrammetry and LiDAR integration in land measurement.', 'Articles', 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', 'pdf', '1.9 MB', 'public'),
('Internal Team Engineering Exam Solutions', 'Private solution sheet for sub-engineer licensing and cadastral survey practice.', 'Notes', 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', 'pdf', '4.2 MB', 'admin')
ON CONFLICT DO NOTHING;

-- ====================================================================
-- INSTRUCTIONS TO SETUP ADMIN USER:
-- 1. Go to Supabase Auth -> Users -> Add User (Create user: anish02210156z@gmail.com with your secure password).
-- 2. Copy the UUID of the generated user.
-- 3. Run the following command in Supabase SQL Editor (replace YOUR_USER_UUID with the copied UUID):
--
-- INSERT INTO public.admin_users (id, email, role)
-- VALUES ('YOUR_USER_UUID', 'anish02210156z@gmail.com', 'administrator');
-- ====================================================================
