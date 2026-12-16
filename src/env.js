import { createClient } from '@supabase/supabase-js'
// Only the public anon key is ever used in the browser. Never put a service-role key here.
window.supabase = { createClient }
window.PBT_ENV = {
  url: import.meta.env.VITE_SUPABASE_URL || '',
  key: import.meta.env.VITE_SUPABASE_ANON_KEY || ''
}

// Load the app only after the config above exists, so script order can never matter.
const s = document.createElement('script')
s.src = import.meta.env.BASE_URL + 'app.js'
document.body.appendChild(s)