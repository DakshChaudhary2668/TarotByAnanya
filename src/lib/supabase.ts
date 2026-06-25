import { createClient, SupabaseClient } from "@supabase/supabase-js";

/**
 * Validates Supabase environment variables and returns a Supabase client.
 * Fails gracefully by returning null instead of throwing an error that crashes the app.
 */
export const getSupabase = (): SupabaseClient | null => {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  let isMissing = false;

  if (!supabaseUrl || supabaseUrl === "your_supabase_project_url") {
    console.error("Missing NEXT_PUBLIC_SUPABASE_URL environment variable.");
    isMissing = true;
  }

  if (!supabaseKey || supabaseKey.includes("your_supabase")) {
    console.error("Missing NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY or ANON_KEY environment variable.");
    isMissing = true;
  }

  if (isMissing) {
    return null;
  }

  if (process.env.NODE_ENV === "development") {
    console.log("Supabase environment variables loaded successfully.");
  }

  // Create and return the client
  return createClient(supabaseUrl as string, supabaseKey as string);
};
