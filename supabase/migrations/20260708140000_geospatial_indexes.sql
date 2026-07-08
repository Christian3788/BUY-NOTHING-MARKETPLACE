create index if not exists items_location_gix on public.items using gist (location);
create index if not exists conversations_item_id_idx on public.conversations (item_id);
create index if not exists messages_conversation_id_idx on public.messages (conversation_id);
