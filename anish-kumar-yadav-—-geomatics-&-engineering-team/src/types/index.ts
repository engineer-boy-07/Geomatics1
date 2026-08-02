export type ResourceCategory = 'Notes' | 'PDFs' | 'Books' | 'Articles';
export type ResourceVisibility = 'public' | 'admin';
export type AccentColor = 'cyan' | 'blue' | 'teal' | 'gold' | 'emerald' | 'violet';
export type BgColor = 'navy' | 'slate' | 'charcoal';
export type HeadingFont = 'Space Grotesk' | 'Poppins' | 'Manrope';
export type BodyFont = 'Inter' | 'Poppins';
export type AnimationIntensity = 'gentle' | 'normal' | 'high' | 'off';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  future_work?: string;
  phone: string;
  facebook: string;
  whatsapp: string;
  avatar_url?: string;
  bio?: string;
  order_index: number;
  is_visible: boolean;
  created_at?: string;
}

export interface Resource {
  id: string;
  title: string;
  description: string;
  category: ResourceCategory;
  file_url: string;
  file_name?: string;
  file_type?: string;
  file_size?: string;
  visibility: ResourceVisibility;
  created_at: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject?: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

export interface SectionVisibility {
  about: boolean;
  vision: boolean;
  team: boolean;
  resources: boolean;
  contact: boolean;
}

export interface SiteSettings {
  id: string;
  owner_name: string;
  owner_title: string;
  owner_future_title: string;
  owner_dob: string;
  owner_dob_public: boolean;
  owner_phone: string;
  owner_email: string;
  owner_address: string;
  owner_facebook: string;
  owner_whatsapp: string;
  owner_avatar_url: string;
  hero_intro: string;
  about_vision_text: string;
  theme_accent_color: AccentColor;
  theme_bg_color: BgColor;
  heading_font: HeadingFont;
  body_font: BodyFont;
  animation_intensity: AnimationIntensity;
  section_visibility: SectionVisibility;
  updated_at?: string;
}

export interface AdminUser {
  id: string;
  email: string;
  role: string;
}
