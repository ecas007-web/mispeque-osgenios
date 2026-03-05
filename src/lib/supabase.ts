import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Faltan variables de entorno de Supabase. Verifica tu archivo .env');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Proyecto = {
  id: string;
  titulo: string;
  descripcion: string;
  tecnologias: string[];
  imagen_url: string | null;
  link_demo: string | null;
  link_github: string | null;
  destacado: boolean;
  orden: number;
  created_at: string;
  updated_at: string;
};
