# Supabase Auth Ready

Effective mode: browser-ready

## Foundation
- Prepare user_id ownership on future records.
- Expect browser auth sessions for normal CRUD actions.
- Keep the UI ready to show login state, even if auth UI is not added yet.
- Separate public data from per-user data.

## Practical defaults
- Browser CRUD should assume anon key + RLS.
- Server-side actions should assume trusted env + service role.
- Fallback mode should still keep the auth contract visible in docs.
