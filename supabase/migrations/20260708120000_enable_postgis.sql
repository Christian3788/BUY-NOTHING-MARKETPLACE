create extension if not exists postgis;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text not null unique,
  avatar_url text,
  karma_score integer not null default 0
);

create type public.item_type as enum ('gift', 'wish');
create type public.item_status as enum ('available', 'pending', 'gifted');

create table if not exists public.items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  description text,
  type public.item_type not null,
  status public.item_status not null default 'available',
  image_path text[] not null default '{}',
  location geography(Point, 4326) not null
);

create table if not exists public.conversations (
  id uuid primary key default gen_random_uuid(),
  item_id uuid not null references public.items(id) on delete cascade,
  buyer_id uuid not null references public.profiles(id) on delete cascade,
  seller_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  sender_id uuid not null references public.profiles(id) on delete cascade,
  content text not null,
  created_at timestamptz not null default now()
);

create or replace function public.nearby_items(user_lat double precision, user_lng double precision, radius_meters integer)
returns table(id uuid, title text, description text, type public.item_type, status public.item_status, image_path text[], location geography)
language plpgsql
as $$
begin
  return query
  select
    i.id,
    i.title,
    i.description,
    i.type,
    i.status,
    i.image_path,
    i.location
  from public.items i
  where st_dwithin(
    i.location,
    geography(st_setsrid(st_makepoint(user_lng, user_lat), 4326)),
    radius_meters
  );
end;
$$;
