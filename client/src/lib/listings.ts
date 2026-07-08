import { supabase } from './supabase';

export interface ListingRecord {
  id: string;
  title: string;
  description: string | null;
  type: 'gift' | 'wish';
  status: string;
  image_url?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  created_at?: string;
}

export async function fetchListings(): Promise<ListingRecord[]> {
  const { data, error } = await supabase
    .from('items')
    .select('id, title, description, type, status, image_url, latitude, longitude, created_at')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return (data ?? []) as ListingRecord[];
}

export async function createListing(input: {
  title: string;
  description: string;
  type: 'gift' | 'wish';
  imageUrl?: string;
  latitude?: number;
  longitude?: number;
}) {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error('Not authenticated');

  const payload = {
    user_id: user.id,
    title: input.title,
    description: input.description,
    type: input.type,
    status: 'available',
    image_url: input.imageUrl?.trim() || null,
    latitude: input.latitude ?? null,
    longitude: input.longitude ?? null,
  };

  const { error } = await supabase.from('items').insert(payload);

  if (error) throw error;
}
