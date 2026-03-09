/*
  # Database per App Pesca Sardegna

  1. Nuove Tabelle
    - `fishing_spots`
      - `id` (uuid, primary key)
      - `user_id` (uuid, riferimento a auth.users)
      - `name` (text, nome dello spot)
      - `latitude` (numeric, latitudine dello spot)
      - `longitude` (numeric, longitudine dello spot)
      - `zone` (text, zona: nord, sud, est, ovest)
      - `notes` (text, note personali)
      - `created_at` (timestamptz, data creazione)
      
  2. Sicurezza
    - Abilita RLS sulla tabella `fishing_spots`
    - Policy per utenti autenticati che possono vedere solo i propri spot
    - Policy per inserire, aggiornare ed eliminare i propri spot
*/

CREATE TABLE IF NOT EXISTS fishing_spots (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  name text NOT NULL,
  latitude numeric NOT NULL CHECK (latitude >= 38.8 AND latitude <= 41.3),
  longitude numeric NOT NULL CHECK (longitude >= 8.1 AND longitude <= 9.8),
  zone text NOT NULL CHECK (zone IN ('nord', 'sud', 'est', 'ovest')),
  notes text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE fishing_spots ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own fishing spots"
  ON fishing_spots FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own fishing spots"
  ON fishing_spots FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own fishing spots"
  ON fishing_spots FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own fishing spots"
  ON fishing_spots FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);