import { supabase } from './supabase';

export async function fetchListings() {
  const { data, error } = await supabase.from('items').select('*').order('created_at', { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function createListing(input: { title: string; description: string; type: 'gift' | 'wish' }) {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error('Not authenticated');

  const { error } = await supabase.from('items').insert({
    user_id: user.id,
    title: input.title,
    description: input.description,
    type: input.type,
    status: 'available',
    image_path: [],
    location: null,
  });

  if (error) throw error;
}
