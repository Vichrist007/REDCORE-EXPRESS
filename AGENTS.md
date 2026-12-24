## Application architecture

- Use TanStack Start file routes with locale-prefixed public pages and a separate authorized administrator area; this keeps language navigation and access boundaries explicit.
- Keep app logic in `src/lib`, shared presentation in `src/components`, and use Supabase with RLS and narrowly scoped tracking RPCs; private shipment contacts must never reach public tracking.
- Persist business records in Cloud, roles in `user_roles`, and only language preference in localStorage; browser storage is not an authorization source.
