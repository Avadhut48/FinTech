import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'sb_publishable_LZ0uVc7YAGERV5JT_yxeaw_M-F-IzMm' // Found in Settings > API
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFrcmJuZHd3ZGZsZHZicWd2Z3N6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzIyNDIzMjYsImV4cCI6MjA4NzgxODMyNn0.98f9gkiwcs1ZLTa4NSGZ7WLsBZ1zFpWYLqTlm3cs42M'   // Found in Settings > API

export const supabase = createClient(supabaseUrl, supabaseKey)