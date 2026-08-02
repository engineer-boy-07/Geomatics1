/// <reference types="vite/client" />
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
  supabaseUrl.startsWith('https://') &&
  supabaseAnonKey &&
  supabaseAnonKey.length > 10
);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// File Upload helper with Supabase Storage or Local Base64 fallback
export async function uploadFileToStorage(file: File, folder = 'uploads'): Promise<string> {
  if (supabase && isSupabaseConfigured) {
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${folder}/${Date.now()}_${Math.random().toString(36).substring(2, 9)}.${fileExt}`;
      
      const { data, error } = await supabase.storage
        .from('portfolio-media')
        .upload(fileName, file, { cacheControl: '3600', upsert: true });

      if (error) {
        console.warn('Supabase storage upload error, using local fallback:', error.message);
      } else if (data) {
        const { data: publicData } = supabase.storage
          .from('portfolio-media')
          .getPublicUrl(data.path);
        return publicData.publicUrl;
      }
    } catch (err) {
      console.warn('Storage upload exception:', err);
    }
  }

  // Fallback: Data URL for preview/demo mode
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
    reader.readAsDataURL(file);
  });
}
