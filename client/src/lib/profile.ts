import { supabase } from './supabase';

export async function ensureProfile(username: string) {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error('No authenticated user');
  }

  const { error } = await supabase.from('profiles').upsert({
    id: user.id,
    username,
    karma_score: 0,
  });

  if (error) {
    throw error;
  }
}
