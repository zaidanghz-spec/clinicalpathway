import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://vpewcjrdiiddawjlmwas.supabase.co";
const supabaseAnonKey =
  "sb_publishable_zMwrFHtq1K0-Cu-taPGDcA_exVfO4yq";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
