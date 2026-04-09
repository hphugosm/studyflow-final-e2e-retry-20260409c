# Supabase Edge Functions

Task type: factual-info-page
Effective mode: browser-ready

## When to use
- Server-side validation before writes.
- Secure aggregation or enrichment.
- Secret-backed integrations.
- Cross-table workflows that should not run in the client.

## Lightweight pattern
- Accept JSON input.
- Verify auth context.
- Read/write via service role only when needed.
- Return small JSON responses for easy UI consumption.

## Future hook points
- Post-create normalization.
- User-scoped data synchronization.
- File processing and asset metadata generation.

## Safety notes
- Do not expose service role keys to browser code.
- Keep function env vars separate from public env vars.
- Prefer RLS for ordinary browser CRUD.
