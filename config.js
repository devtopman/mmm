/* ------------------------------------------------------------------
   Supabase connection for the shared "Notes to each other" wall.

   These two values are PUBLIC and safe to commit:
     • the Project URL
     • the "publishable" key (sb_publishable_...), formerly the anon key

   Access is controlled by the Row Level Security policies you set in
   Supabase (see README.md). NEVER put the secret key (sb_secret_...)
   or the Postgres database password in this file.
------------------------------------------------------------------- */
window.SUPABASE_URL = "https://kqmqjhhdrsbutuojnoeb.supabase.co";
window.SUPABASE_ANON_KEY = "sb_publishable_oZ0Bd2zgKACsT8SM3YopYw_D1Y8f6kP";
