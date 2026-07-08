export type ItemType = 'gift' | 'wish';
export type ItemStatus = 'available' | 'pending' | 'gifted';

export interface Profile {
  id: string;
  username: string;
  avatar_url?: string | null;
  karma_score?: number;
}
