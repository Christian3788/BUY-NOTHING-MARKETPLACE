import { serve } from 'https://deno.land/std@0.177.0/http/server.ts';

type ItemInsertPayload = {
  type: 'INSERT';
  table: string;
  record?: {
    id?: string;
    title?: string;
    description?: string;
    type?: string;
    latitude?: number | null;
    longitude?: number | null;
    user_id?: string;
  };
};

serve(async (req) => {
  const payload = (await req.json().catch(() => ({}))) as ItemInsertPayload;
  const record = payload.record;

  if (payload.table === 'items' && payload.type === 'INSERT' && record) {
    return new Response(JSON.stringify({
      ok: true,
      message: 'Item insert webhook received.',
      itemId: record.id,
      title: record.title,
      location: record.latitude != null && record.longitude != null
        ? { latitude: record.latitude, longitude: record.longitude }
        : null,
      nearbyUsers: [],
    }), {
      headers: { 'Content-Type': 'application/json' },
      status: 200,
    });
  }

  return new Response(JSON.stringify({
    ok: true,
    message: 'Push edge function scaffold is ready.',
    payload,
  }), {
    headers: { 'Content-Type': 'application/json' },
    status: 200,
  });
});
