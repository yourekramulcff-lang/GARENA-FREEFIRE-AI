const SUPABASE_URL = "https://lqsxenvbssinsabuqspe.supabase.co";

const SUPABASE_KEY = "sb_publishable_fGkx3YbER9Jwl5COIityJA_-pkssl06";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

console.log("GARENA AI Supabase Connected");
