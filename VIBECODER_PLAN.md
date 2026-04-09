# Vibecoder Implementation Plan

Goal: Create a modern Czech product showcase website for StudyFlow (student planning assistant) with ONLY this file structure: index.html, jak-to-funguje.html, funkce.html, kontakt.html, faq.html, sources.html, assets/styles.css, assets/images/, site-manifest.json. Do not create extra website pages beyond this set. StudyFlow helps students track tasks and deadlines, set priorities, split large tasks into smaller actionable steps, recommend what to do today, and reduce chaos and stress. The product should feel like a smart student assistant, not a generic todo list. Content must be concrete, finished, production-like, and specific: no placeholder-like text, no prompt echo, no generic filler, no meta commentary. Homepage must include: strong hero, concrete student problem, clear solution explanation, exactly 4 core features, impact, and CTA. Jak-to-funguje page must include these exact steps with high-quality concrete copy: 1) student enters tasks, 2) system recognizes priorities, 3) system splits large tasks into smaller steps, 4) system proposes a plan for today. Funkce page must include concrete blocks for task/deadline overview, smart priorities, big-task breakdown, and daily plan. kontakt.html must include a small practical newsletter/waitlist block with email input, success/error states, and Supabase-ready insert target newsletter_signups using client-safe anon/publishable model only; never service key in client. FAQ must be short, concrete, usable. Sources must be short and clean. Use challenge mode, design-enhanced mode, and supabase mode. Produce challenge artifacts: JUDGE_BRIEF.md, 60_SEC_PITCH.md, 3_MIN_PITCH.md, DEMO_SCRIPT.md, FAQ_FOR_JUDGES.md, SUBMISSION_BUNDLE.md, submission-bundle/BUNDLE_INDEX.md. Produce docs: PROJECT_SUMMARY.md, DEMO_WALKTHROUGH.md, PITCH.md, HTML_QUALITY_CHECKLIST.md, CLEAN_EXPORT.md when relevant, brief newsletter/Supabase setup notes, and PUBLISH_REPORT.md after publish. Publish to a NEW public GitHub repository and enable GitHub Pages with clean public set.
Factual task: yes
Supabase requested: yes
Supabase mode: browser-ready

## Workspace Summary
- Path: /Users/hugo/V3ibecoder/opencode-orchestrator-cli/showcases/studyflow-final-e2e-retry-20260409c
- Looks like project: no
- Key files: none

## Research
- Subject: not create extra website pages beyond this set
- Sources: 2
- Verified facts: 5

## Planner
- Summary: ```json
- Task: "decisions": [
- Task: "Použít v0 design styl - moderní, čistý, student-friendly vzhled",
- Task: "Implementovat Supabase newsletter s anon klíčem (client-safe přístup)",
- Task: "Vytvořit konkrétní, produkční-ready copy bez placeholderů",
- Task: "Strukturovat 4 jádrové funkce: task tracking, smart priorities, task breakdown, daily plan",

## Architect
- Summary: ```json
- Decision: {
- Decision: "summary": "Vytvoření kompletního Czech product showcase webu pro StudyFlow (studentský plánovací asistent) s 8 HTML stránkami, CSS styly, manifestem a všemi challenge artefakty. Web bude publikován na novém veřejném GitHub repozitáři s GitHub Pages. Design v0-style, Supabase-ready newsletter, challenge mode framing.",

## Builder
- Summary: ```json | Fallback multi-page HTML artifact set generated.
- Build task: "decisions": [
- Build task: "Použít v0 design styl - moderní, čistý, student-friendly vzhled s kartami, hero, CTA bloky",
- Build task: "Implementovat Supabase newsletter s anon klíčem (client-safe přístup) bez service key",
- Build task: "Vytvořit konkrétní, produkční-ready copy bez placeholderů",
- Build task: "Strukturovat 4 jádrové funkce: task tracking, smart priorities, task breakdown, daily plan",
- Build task: Vytvořit index.html, sources.html, faq.html a assets/styles.css
- File write: index.html
- File write: sources.html
- File write: faq.html
- File write: assets/styles.css
- File write: site-manifest.json

## Reviewer
- Summary: ```json
- Check: /Users/hugo/V3ibecoder/opencode-orchestrator-cli/showcases/studyflow-final-e2e-retry-20260409c/index.html: exists
- Check: /Users/hugo/V3ibecoder/opencode-orchestrator-cli/showcases/studyflow-final-e2e-retry-20260409c/index.html: sufficient length
- Check: /Users/hugo/V3ibecoder/opencode-orchestrator-cli/showcases/studyflow-final-e2e-retry-20260409c/index.html: contains placeholders
- Check: /Users/hugo/V3ibecoder/opencode-orchestrator-cli/showcases/studyflow-final-e2e-retry-20260409c/index.html: no prompt echo detected
- Check: /Users/hugo/V3ibecoder/opencode-orchestrator-cli/showcases/studyflow-final-e2e-retry-20260409c/index.html: has quote/stat/highlight block
- Check: /Users/hugo/V3ibecoder/opencode-orchestrator-cli/showcases/studyflow-final-e2e-retry-20260409c/index.html: has challenge evidence blocks
- Check: /Users/hugo/V3ibecoder/opencode-orchestrator-cli/showcases/studyflow-final-e2e-retry-20260409c/index.html: has sources section
- Check: /Users/hugo/V3ibecoder/opencode-orchestrator-cli/showcases/studyflow-final-e2e-retry-20260409c/index.html: has citation layer
- Check: /Users/hugo/V3ibecoder/opencode-orchestrator-cli/showcases/studyflow-final-e2e-retry-20260409c/index.html: excluded facts not used as certain info
- Check: /Users/hugo/V3ibecoder/opencode-orchestrator-cli/showcases/studyflow-final-e2e-retry-20260409c/index.html: uncertain facts not used as certain info
- Check: /Users/hugo/V3ibecoder/opencode-orchestrator-cli/showcases/studyflow-final-e2e-retry-20260409c/index.html: has section-to-fact binding
- Check: /Users/hugo/V3ibecoder/opencode-orchestrator-cli/showcases/studyflow-final-e2e-retry-20260409c/index.html: cited source URLs 0/1
- Check: /Users/hugo/V3ibecoder/opencode-orchestrator-cli/showcases/studyflow-final-e2e-retry-20260409c/sources.html: exists
- Check: /Users/hugo/V3ibecoder/opencode-orchestrator-cli/showcases/studyflow-final-e2e-retry-20260409c/sources.html: sufficient length
- Check: /Users/hugo/V3ibecoder/opencode-orchestrator-cli/showcases/studyflow-final-e2e-retry-20260409c/sources.html: contains placeholders
- Check: /Users/hugo/V3ibecoder/opencode-orchestrator-cli/showcases/studyflow-final-e2e-retry-20260409c/sources.html: no prompt echo detected
- Check: /Users/hugo/V3ibecoder/opencode-orchestrator-cli/showcases/studyflow-final-e2e-retry-20260409c/sources.html: has quote/stat/highlight block
- Check: /Users/hugo/V3ibecoder/opencode-orchestrator-cli/showcases/studyflow-final-e2e-retry-20260409c/sources.html: has challenge evidence blocks
- Check: /Users/hugo/V3ibecoder/opencode-orchestrator-cli/showcases/studyflow-final-e2e-retry-20260409c/sources.html: has sources section
- Check: /Users/hugo/V3ibecoder/opencode-orchestrator-cli/showcases/studyflow-final-e2e-retry-20260409c/sources.html: has citation layer
- Check: /Users/hugo/V3ibecoder/opencode-orchestrator-cli/showcases/studyflow-final-e2e-retry-20260409c/sources.html: excluded facts not used as certain info
- Check: /Users/hugo/V3ibecoder/opencode-orchestrator-cli/showcases/studyflow-final-e2e-retry-20260409c/sources.html: uncertain facts not used as certain info
- Check: /Users/hugo/V3ibecoder/opencode-orchestrator-cli/showcases/studyflow-final-e2e-retry-20260409c/sources.html: has section-to-fact binding
- Check: /Users/hugo/V3ibecoder/opencode-orchestrator-cli/showcases/studyflow-final-e2e-retry-20260409c/sources.html: cited source URLs 0/1
- Check: /Users/hugo/V3ibecoder/opencode-orchestrator-cli/showcases/studyflow-final-e2e-retry-20260409c/faq.html: exists
- Check: /Users/hugo/V3ibecoder/opencode-orchestrator-cli/showcases/studyflow-final-e2e-retry-20260409c/faq.html: sufficient length
- Check: /Users/hugo/V3ibecoder/opencode-orchestrator-cli/showcases/studyflow-final-e2e-retry-20260409c/faq.html: contains placeholders
- Check: /Users/hugo/V3ibecoder/opencode-orchestrator-cli/showcases/studyflow-final-e2e-retry-20260409c/faq.html: no prompt echo detected
- Check: /Users/hugo/V3ibecoder/opencode-orchestrator-cli/showcases/studyflow-final-e2e-retry-20260409c/faq.html: has quote/stat/highlight block
- Check: /Users/hugo/V3ibecoder/opencode-orchestrator-cli/showcases/studyflow-final-e2e-retry-20260409c/faq.html: has challenge evidence blocks
- Check: /Users/hugo/V3ibecoder/opencode-orchestrator-cli/showcases/studyflow-final-e2e-retry-20260409c/faq.html: has sources section
- Check: /Users/hugo/V3ibecoder/opencode-orchestrator-cli/showcases/studyflow-final-e2e-retry-20260409c/faq.html: has citation layer
- Check: /Users/hugo/V3ibecoder/opencode-orchestrator-cli/showcases/studyflow-final-e2e-retry-20260409c/faq.html: excluded facts not used as certain info
- Check: /Users/hugo/V3ibecoder/opencode-orchestrator-cli/showcases/studyflow-final-e2e-retry-20260409c/faq.html: uncertain facts not used as certain info
- Check: /Users/hugo/V3ibecoder/opencode-orchestrator-cli/showcases/studyflow-final-e2e-retry-20260409c/faq.html: has section-to-fact binding
- Check: /Users/hugo/V3ibecoder/opencode-orchestrator-cli/showcases/studyflow-final-e2e-retry-20260409c/faq.html: cited source URLs 0/1
- Check: factual artifact FACTS.json: exists
- Check: factual artifact FACT_BINDINGS.json: exists
- Check: factual artifact SOURCE_AUDIT.md: missing
- Check: factual artifact RESEARCH_NOTES.md (or equivalent): exists
- Check: fact bindings count: 5
- Check: all binding pagePath values point to existing HTML artifacts
- Check: factual run topology: multi-page (3 HTML artifacts)
- Check: bindings do not reference excluded facts
- Check: bindings do not use weak-source facts as verified baseline
- Check: all required factual sections have bindings
- Check: section 'Časté dotazy' appears in /Users/hugo/V3ibecoder/opencode-orchestrator-cli/showcases/studyflow-final-e2e-retry-20260409c/index.html but has no fact bindings
- Check: /Users/hugo/V3ibecoder/opencode-orchestrator-cli/showcases/studyflow-final-e2e-retry-20260409c/index.html: no unbound numeric factual details detected
- Check: /Users/hugo/V3ibecoder/opencode-orchestrator-cli/showcases/studyflow-final-e2e-retry-20260409c/index.html: no unbound superlative claim detected (oldest/nejstarší)
- Check: section 'Časté dotazy' appears in /Users/hugo/V3ibecoder/opencode-orchestrator-cli/showcases/studyflow-final-e2e-retry-20260409c/sources.html but has no fact bindings
- Check: /Users/hugo/V3ibecoder/opencode-orchestrator-cli/showcases/studyflow-final-e2e-retry-20260409c/faq.html: no unbound numeric factual details detected
- Check: /Users/hugo/V3ibecoder/opencode-orchestrator-cli/showcases/studyflow-final-e2e-retry-20260409c/faq.html: no unbound superlative claim detected (oldest/nejstarší)
- Check: multipage index.html: exists
- Check: multipage sources.html: exists
- Check: multipage faq.html: exists
- Check: multipage assets/styles.css: exists
- Check: multipage site-manifest.json: exists
- Check: multipage nav index.html: complete links
- Check: multipage nav sources.html: complete links
- Check: multipage nav faq.html: complete links
- Next: "Challenge mode: všechny výstupy v soutěžním framu s důrazem na porotu"
- Next: ],

## Supabase Foundation
- Effective mode: browser-ready
- Browser-ready: yes
- Server-ready: no
- Auth-ready: yes
- Storage-ready: yes
- Edge-ready: no
- Data-ready: yes
- Note: requested: yes
- Note: browser-ready: yes
- Note: server-ready: no
- Note: auth-ready: yes
- Note: storage-ready: yes
- Note: edge-ready: no
- Note: data-ready: yes
- Note: service role key not detected; keep server code auth-safe and browser-safe
- Note: anon key detected for browser-safe CRUD reads/writes

## Creative Council
- Not used
