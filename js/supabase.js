
// Supabase connection

const SUPABASE_URL = "https://ixkypehtszoyghrlsnau.supabase.co";
const SUPABASE_KEY = "sb_publishable_R9YPl4KYYeccD2NSwUcmEA__m_Y0yBb";

window.supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);
