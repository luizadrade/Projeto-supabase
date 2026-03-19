import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://btacrpkdfzhwpfopaynj.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ0YWNycGtkZnpod3Bmb3BheW5qIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM4MzIxNTYsImV4cCI6MjA4OTQwODE1Nn0.2z2Ybw9Ju8iA0dQhALKOOdnTMQdSVq5apy2dImFhkY0'

export const supabase = createClient(supabaseUrl, supabaseKey)