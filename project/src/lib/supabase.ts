import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface FishingSpot {
  id: string;
  user_id: string;
  name: string;
  latitude: number;
  longitude: number;
  zone: string;
  notes: string;
  created_at: string;
}

export interface FishingData {
  weather: {
    temp: number;
    windSpeed: number;
    windDeg: number;
    description: string;
    sunrise: number;
    sunset: number;
  };
  sea: {
    waveHeight: number;
    waterTemp: number;
  };
  moon: {
    phase: number;
    phaseName: string;
  };
  timestamp: string;
}
