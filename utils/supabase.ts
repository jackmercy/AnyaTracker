import { REACT_NATIVE_SUPABASE_URL, SUPABASE_ANON_PUBLIC } from '@/env/env';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';
import 'react-native-url-polyfill/auto';

const supabaseUrl = REACT_NATIVE_SUPABASE_URL;
const supabaseAnonKey = SUPABASE_ANON_PUBLIC;

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
