# Buy Nothing Marketplace

A hyper-local, privacy-conscious community marketplace built with Expo + React Native on the client and Supabase + PostGIS on the backend. The architecture is designed for location-aware listings, lightweight real-time chat, and a future-ready edge-function notification pipeline.

## Architecture Summary

- Client: Expo React Native with TypeScript for a cross-platform mobile experience.
- Backend: Supabase for authentication, relational storage, real-time subscriptions, and edge functions.
- Geospatial layer: PostgreSQL with PostGIS enables proximity queries and location-based item discovery.
- Privacy approach: public map pins are fuzzed on the client side, while precise coordinates remain on the backend for authenticated queries.

## System Architecture

```mermaid
flowchart LR
  A[Expo Mobile App] --> B[Supabase Auth]
  A --> C[Supabase Database]
  A --> D[Supabase Realtime]
  C --> E[PostGIS Geometry]
  C --> F[Edge Function Push]
  G[Item Insert Webhook] --> F
  F --> H[Push Notifications]
```

## Repository Structure

- client/: Expo React Native application
- supabase/: migrations, config, and edge functions
- supabase/migrations/: database schema and PostGIS setup
- supabase/functions/push/: TypeScript edge-function scaffold

## Local Setup

1. Clone the repository and install dependencies.
2. Create a client environment file from the example:
   - cp client/.env.example client/.env
3. Fill in the Supabase values:
   - EXPO_PUBLIC_SUPABASE_URL
   - EXPO_PUBLIC_SUPABASE_ANON_KEY
4. Install client dependencies:
   - cd client
   - npm install
5. Start the Expo app:
   - npm start
6. Apply database migrations with the Supabase CLI when available:
   - supabase db push

## Migration Notes

The database scaffold includes:

- PostGIS extension enablement
- profiles, items, conversations, and messages tables
- a PL/pgSQL proximity helper for nearby item lookup
- geospatial indexes for location-based filtering

## Next Implementation Steps

- Add authenticated item creation and image upload
- Wire real map markers and clustering
- Expand the edge function to process item insert webhooks and notify nearby users
- Add richer chat and conversation flows
