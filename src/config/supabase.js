import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://nseacrrbqrfqrjovlyzo.supabase.co";
const supabaseAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5zZWFjcnJicXJmcXJqb3ZseXpvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ2MTU4NDcsImV4cCI6MjA3MDE5MTg0N30.3HQEs0DqiL5z9daIKzD-KCVJgfg6Isq6390sJflBrhM";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
  