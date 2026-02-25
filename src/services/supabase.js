
import { createClient } from '@supabase/supabase-js'
const supabaseUrl = 'https://zvrzhwicezpchmypwnoh.supabase.co'
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp2cnpod2ljZXpwY2hteXB3bm9oIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzQwOTY1MTAsImV4cCI6MjA0OTY3MjUxMH0.1RqXLRijJU-4HioKxcpB9mDlrcTxQRcIxBItejXwy8U"
const supabase = createClient(supabaseUrl, supabaseKey)

export default supabase;