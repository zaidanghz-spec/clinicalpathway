import { createClient } from "@supabase/supabase-js"

const supabaseUrl = "https://vpewcjrdiiddawjlmwas.supabase.co"

const supabaseAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZwZXdjanJkaWlkZGF3amxtd2FzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA4OTQ0NTcsImV4cCI6MjA4NjQ3MDQ1N30.GpTp4jtkE2S9-h5IfQQLEn8yhWUJAQ8tF79F03E6N3M"

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
