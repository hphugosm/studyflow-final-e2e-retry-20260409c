# Supabase Foundation

Goal: Create a modern Czech product showcase website for StudyFlow (student planning assistant) with ONLY this file structure: index.html, jak-to-funguje.html, funkce.html, kontakt.html, faq.html, sources.html, assets/styles.css, assets/images/, site-manifest.json. Do not create extra website pages beyond this set. StudyFlow helps students track tasks and deadlines, set priorities, split large tasks into smaller actionable steps, recommend what to do today, and reduce chaos and stress. The product should feel like a smart student assistant, not a generic todo list. Content must be concrete, finished, production-like, and specific: no placeholder-like text, no prompt echo, no generic filler, no meta commentary. Homepage must include: strong hero, concrete student problem, clear solution explanation, exactly 4 core features, impact, and CTA. Jak-to-funguje page must include these exact steps with high-quality concrete copy: 1) student enters tasks, 2) system recognizes priorities, 3) system splits large tasks into smaller steps, 4) system proposes a plan for today. Funkce page must include concrete blocks for task/deadline overview, smart priorities, big-task breakdown, and daily plan. kontakt.html must include a small practical newsletter/waitlist block with email input, success/error states, and Supabase-ready insert target newsletter_signups using client-safe anon/publishable model only; never service key in client. FAQ must be short, concrete, usable. Sources must be short and clean. Use challenge mode, design-enhanced mode, and supabase mode. Produce challenge artifacts: JUDGE_BRIEF.md, 60_SEC_PITCH.md, 3_MIN_PITCH.md, DEMO_SCRIPT.md, FAQ_FOR_JUDGES.md, SUBMISSION_BUNDLE.md, submission-bundle/BUNDLE_INDEX.md. Produce docs: PROJECT_SUMMARY.md, DEMO_WALKTHROUGH.md, PITCH.md, HTML_QUALITY_CHECKLIST.md, CLEAN_EXPORT.md when relevant, brief newsletter/Supabase setup notes, and PUBLISH_REPORT.md after publish. Publish to a NEW public GitHub repository and enable GitHub Pages with clean public set.
Task type: factual-info-page
Workspace: /Users/hugo/V3ibecoder/opencode-orchestrator-cli/showcases/studyflow-final-e2e-retry-20260409c
Requested: yes
Effective mode: browser-ready
Browser-ready: yes
Server-ready: no
Auth-ready: yes
Storage-ready: yes
Edge-ready: no
Data-ready: yes

## What this layer is for
- Keep Supabase optional and non-destructive.
- Give future Vibecoder projects a safe CRUD-ready foundation.
- Separate browser-safe usage from secure server-side usage.
- Keep auth, storage, and edge-function readiness explicit.

## Current config snapshot
- URL configured: yes
- Browser anon key configured: yes
- Service role key configured: no
- Fallback: Browser client is ready, but server-only key is not present.

## Safe defaults
- Browser code should only use anon/public credentials.
- Server-only code may use service role credentials.
- Never commit secrets into generated client-side assets.
- Start with local fallback scaffolds when keys are missing.

## MVP CRUD pattern
- listRecords(table)
- getRecord(table, id)
- createRecord(table, payload)
- updateRecord(table, id, payload)
- deleteRecord(table, id)
- uploadFile(bucket, path, file)
- publicUrl(bucket, path)

## Auth-ready foundation
- Keep user-scoped tables ready for RLS.
- Prefer user_id columns on future domain tables.
- Treat browser auth as anon-key driven and session-based.

## Storage-ready foundation
- Treat file URLs as public assets only when bucket policy allows it.
- Keep upload helpers separate from database CRUD helpers.

## Edge/serverless-ready foundation
- Reserve Supabase Edge Functions for trusted server-side logic.
- Keep auth checks and admin operations out of the browser bundle.

## Security awareness
- requested: yes
- browser-ready: yes
- server-ready: no
- auth-ready: yes
- storage-ready: yes
- edge-ready: no
- data-ready: yes
- service role key not detected; keep server code auth-safe and browser-safe
- anon key detected for browser-safe CRUD reads/writes
