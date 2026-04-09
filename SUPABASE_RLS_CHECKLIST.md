# Supabase RLS Checklist

Task type: factual-info-page
Effective mode: browser-ready

## Row-level security
- Enable RLS on every user-facing table.
- Create policies for select/insert/update/delete explicitly.
- Use auth.uid() or equivalent user ownership checks.
- Keep admin/service-role access server-side only.

## Safe table shape
- Prefer id, user_id, created_at, updated_at columns.
- Avoid exposing secrets in public rows.
- Keep public tables separate from user-private tables when possible.

## Auth readiness
- Assume session-based browser auth.
- Plan for user-owned records from day one.
- Keep shared/public data separate from personal data.

## Storage readiness
- Separate public assets from private uploads.
- Build signed URL logic only when truly needed.
- Never expose service role credentials in the client.

## Edge/serverless logic
- Put trusted writes or cross-table workflows behind edge functions.
- Keep secrets in server runtime env only.

## Operational checks
- Confirm browser-safe CRUD uses anon credentials only.
- Confirm server helpers never ship to the browser bundle.
- Confirm the fallback path works when Supabase keys are missing.
