import { createClient } from "@supabase/supabase-js";
import type { Database } from "./types";

const SUPABASE_URL = "https://aizkcbvhxiaeunqdjkto.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFpemtjYnZoeGlhZXVucWRqa3RvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQ4MzQ1NTEsImV4cCI6MjEwMDQxMDU1MX0.pO_0xrjdWGhGXabOuDiUWAwMl0vVGEYEPk-Wju5n2DM";

export const supabase = createClient<Database>(SUPABASE_URL, SUPABASE_ANON_KEY);
