import { createClient } from "@supabase/supabase-js";

const supabaseUrl =
  "https://rfyxkizkgqmmofnqgjvp.supabase.co";

const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJmeXhraXprZ3FtbW9mbnFnanZwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODEyODAwNjIsImV4cCI6MjA5Njg1NjA2Mn0.9G_EmISda177_DS3U26K1nc8g6SqMxP7mQk0MdR4-3c";

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
);