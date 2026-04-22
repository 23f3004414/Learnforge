import { createClient } from "@supabase/supabase-js";

const envUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
const envKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();

/** True when both URL and anon key are set (real project). */
export const isSupabaseConfigured = Boolean(envUrl && envKey);

/**
 * Placeholders only so `createClient` does not throw when .env is missing.
 * All requests fail until you set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.
 */
const supabaseUrl =
    envUrl || "https://unconfigured.invalid";
const supabaseAnonKey =
    envKey ||
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6ImFub24iLCJleHAiOjE5ODM4MTI5OTZ9.CRXP1A7WOeoJeXxjNni43kdQwgnWNReilDMblYTn_I0";

export type StudySet = {
    id: number;
    created_at: string;
    name?: string;
};

export type StudyMaterial = {
    id: string;
    created_at: string;
    study_set: number;
};

export type CategoryScore = {
    id?: number;
    category_name: string;
    questions_right: number;
    questions_solved: number;
    created_at?: string;
};

export type StudySetScore = {
    id: number;
    questions_right: number;
    questions_solved: number;
    created_at?: string;
};

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export default supabase;
