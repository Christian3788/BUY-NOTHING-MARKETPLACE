import { serve } from 'https://deno.land/std@0.177.0/http/server.ts';

serve(async (req) => {
  const payload = await req.json().catch(() => ({}));

  return new Response(JSON.stringify({
    ok: true,
    message: 'Push edge function scaffold is ready.',
    payload,
  }), {
    headers: { 'Content-Type': 'application/json' },
    status: 200,
  });
});
