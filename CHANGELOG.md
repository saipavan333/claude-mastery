# Changelog

All notable changes to **Claude Mastery — Zero to Operator**, newest first.
Facts (prices, model names, limits) live in `content/facts.js`, each stamped with
the date it was last checked against Anthropic's own pages. When a fact changes,
update `facts.js` **and** add a line here.

The format loosely follows [Keep a Changelog](https://keepachangelog.com/).

---

## 2026-12-30

### Added
- **Track 17: Work Like Claude** (7 lessons): the five gates, defining done, verification, delegating to agents,
  choosing model and effort by test, upgrading to the 5.6 models, and building a tested Claude Code mod.
- **The Dojo** (`#dojo`, `content/dojo.js`): six scored drills. The API preflight drill is a working request checker.
- **The Live Lab** (`#live`, `content/livelab.js`): seven real API experiments with the learner's own key (memory only).
- Cheat sheets for tracks 15, 16 and 17. 13 glossary terms, 5 interview questions.
- `tools/test_dojo.js`, run by `npm run verify`.

### Fixed (checked 2026-12-30 against Anthropic's own pages)
- **Models:** Opus 5.6, Sonnet 5.6 and Fable 5.2 replace 5.5 / 5.1. Fable is now $8 / $40, so the top-to-bottom price
  spread is about 80x, not 100x. Sonnet's default effort is now medium. Thinking can't be disabled on Sonnet 5.6.
- **Structured outputs (9.5):** new stop reason `schema_enforcement_failed`; samples now accept only `end_turn`.
- **max_tokens (9.1, 9.3, 9.5, 16.5):** thinking counts toward the limit, so sample limits of 400 to 800 were raised.
- **Tool use (9.4):** forced `tool_choice` is a 400 on the 5.6 models; use strict tools with auto.
- **Claude Code (7.2 to 7.4):** the terminal starts in auto mode; all six permission modes listed; custom commands are
  now skills; checkpoints don't track shell-only changes; `/code-review`, `/btw`, `/goal` added.
- **9.7 practice:** cost arithmetic redone with current prices.
- **App (16.1, facts):** Sheets, Whiteboards and Motion are generally available; the separate Design site closed;
  Claude Duet left preview; Dispatch retired.
- Spelling is now American English throughout. Two small-phone overflows (7.7, 8.4) and the breadcrumb hidden behind
  the menu button are fixed.

### Not verified this round
- No page listed Claude app changes dated 5 November to 2 December 2026, so something from those weeks may be missing.
- Facts still stamped 2026-11-03 or earlier on the Current facts page were not rechecked. The same goes for the job-market
  and certification lessons (tracks 11 to 13).

## 2026-11-03

### Fixed (wrong facts, checked 2026-11-03 against Anthropic's own pages)
- **Tokens per word (1.2, glossary, cheat sheet, 1.2 lab).** The course taught "1 token = 3/4 word" and claimed the 2026
  tokenizer packs ~30% *more* text per token. The models overview says the opposite: on the tokenizer introduced with
  Opus 4.7, 1M tokens is about 555k words (it was about 750k). Rule of thumb is now tokens = words x 1.8.
- **Plans (1.5, facts).** "Max 20x" is now **Ultra** ($200/mo: no 5-hour limit for verified accounts, 10x Pro weekly,
  $200/mo API credits). Max ($100) includes $100/mo API credits; Team pools up to $500/mo; Enterprise has a 20-seat
  minimum plus usage at API rates. "Subscriptions don't include API credits" removed.
- **Temperature and prefill (9.2, 3.3, 2.5, glossary, cheat sheets).** On API version `2026-10-21` (default in Python
  SDK 2.0+ / TypeScript SDK 1.0+) `temperature`, `top_p`, `top_k` are a 400 on every model; Claude 4.7+ accept only the
  default. A prefilled assistant turn is a 400 on every current model. 9.2 rebuilt around effort, adaptive thinking,
  stop sequences and streaming; consistency taught as examples + structure + evals.
- **`content[0].text` (9.1, 16.5).** Current models can return a thinking block first; samples now join text blocks.
- **Structured outputs (9.5).** `additionalProperties: false` is required; check `stop_reason` for refusal/max_tokens.
- **Caching (9.6, glossary, 2.3).** Cache reads are 0.05x on Opus 5.5 and Sonnet 5.5, 0.025x on Fable 5.1, 0.1x on
  others; 5-minute writes 1.25x, 1-hour 2x. Added worked break-even and daily-cost arithmetic.
- **MCP server (8.4).** `mcp` 2.x removed `mcp.server.fastmcp`; the lesson server now uses `MCPServer` and was run end
  to end under mcp 2.3.0. `claude mcp add --transport stdio ...` syntax updated.
- **Chrome (6.1)** is GA on paid plans, not beta. **Mythos 5.1** wording reduced to what the docs state.

### Added
- A **school-kid analogy** on all 100 lessons (`content/analogies.js`, rendered as "School-kid picture").
- **7.5 Under the hood:** real SKILL.md, subagent, hooks `settings.json` and a tested PreToolUse guard (exit 2 blocks),
  plugin layout and install commands. **10.5 Grading an agent:** outcome vs path, pass@k vs pass^k with numbers.
- Agent Skills standard donated to the Agentic AI Foundation (22 Oct 2026) noted in 4.8, 7.5, 16.4 and facts.
- 9.6 calculator: model presets with real cache multipliers, hit rate, write premium.
- `tools/build_assistant_data.js`; Ask-AI index regenerated (88 -> 100 lessons).
- Wide tables scroll sideways on phones instead of being clipped.
- Version 1.3; service-worker cache v20. OG images intentionally not regenerated (font fallback on this machine).

## 2026-10-23

### Verified (checked 2026-10-23 against Anthropic's own pages)
- **The frontier moved to the 5.5 generation.** **Opus 5.5** (`claude-opus-5-5`) is now the
  default "start here" model at **$4 / $20 per MTok** (down from Opus 5's $5/$25); **Sonnet 5.5**
  (`claude-sonnet-5-5`, $2/$10) is the speed/intelligence workhorse; **Haiku 5.5** (`claude-haiku-5-5`)
  is the cheapest, fastest small model — now **1M context** (up from 200k) and roughly **75% cheaper**
  than Haiku 4.5 (from $0.10 / $0.50). **Fable 5.1** (`claude-fable-5-1`, $10/$50) remains the premium
  top tier; **Mythos 5.1** is now a Claude Security / trusted-access model and left the general lineup.
- **Every current model now carries the full 1,000,000-token window** — the old 200k standard is
  retired. Corrected the context-window lesson (1.2) and the model-family lesson (1.3); the
  premium-vs-cheapest price spread widened to ~100× (quiz updated to match).
- **Docs, Slides & Design left beta** — generally available on every plan, including Free. Noted the
  new **Dashboards** + **Motion** (beta) surfaces, monthly API credits on Max/Team, and the Sonnet 5.5
  cache-read price cut to $0.10. Code examples updated to the 5.5 model IDs.
- Re-stamped currency notes to October 2026; course version → 1.2; service-worker cache → v19.

### Not changed this round (flagged for a future pass)
- No new tracks or lessons. Two notable standalone launches from the month — **Claude Duet** (a
  proactive-agent app, research preview) and **Claude Code mods** — are candidates for a future lesson,
  not yet taught here. This was a currency/standards refresh, not an expansion.

## 2026-09-22

### Verified (checked 2026-09-22 against Anthropic's own pages)
- **Frontier models:** Claude **Opus 5** (`claude-opus-5`, $5/$25 per MTok) is the default
  "start here" flagship (released 2026-07-24); **Fable 5.1** (`claude-fable-5-1`, $10/$50) and
  its trusted-access sibling **Mythos 5.1** are the premium top tier (released 2026-09-01);
  **Sonnet 5** (`claude-sonnet-5`) is now **$2/$10** (the old intro price is standard);
  **Haiku 4.5** ($1/$5). Frontier models are 1M context / 128k output; Haiku 4.5 is 200k.
- **Plans unchanged:** Free $0 · Pro $20 ($17 annual) · Max 5×/20× from $100/$200 · Team
  $25/seat ($20 annual), premium seat $125 ($100) · Enterprise $20/seat.
- Corrected the model-family lesson (1.3): Opus 5 is the flagship, Fable 5.1 the premium
  escalation; retired "Opus 4.8" as a current model. Re-dated every "as of July 2026"
  snapshot to September 2026. Course version → 1.1.

### Added
- **New Track 16 — "The 2026 Frontier: New Powers & Build-Alongs"** (6 lessons). The course
  is now **100 lessons across 16 tracks**. It covers the merged Cowork + chat app with Claude
  **Docs & Slides**; the rebuilt **Projects** (parallel threads, shared memory, libraries);
  **Claude in Chrome** (GA); and two hands-on build-alongs — shipping an Agent **Skill**
  (Skills API) and a **document-intelligence agent** (Files API) — capped by a "sell a
  vertical" lesson grounded in the 2026 industry-plugin wave (Salesforce, financial advisors,
  small business, teachers).
- Regenerated all prerendered SEO pages, per-lesson OG images, and the sitemap for 100 lessons.

## 2026-08-01

### Added
- **Living currency engine.** Every volatile fact (plan prices, model lineup, API
  rates, limits) now lives in one file, `content/facts.js`, each with a `asOf`
  date and an official source link.
- **Current facts page** (`#current`) — a single verified fact sheet, with a
  per-fact "verified / review-due" chip and source links.
- **Verified badges on lessons.** Any lesson carrying time-sensitive facts shows a
  "✓ Verified · <date>" badge that flips to "⚠ Review due" once the fact passes its
  staleness window, and links to the Current facts page.
- **Scheduled currency check** (`.github/workflows/currency-check.yml`) — a monthly
  GitHub Action that flags any fact past its review window and opens/updates a
  tracking issue, plus a best-effort reachability check of the source pages.
- **Real spaced-retrieval engine (SM-2).** The flashcard deck is now a proper
  "due today" queue over your one-breath summaries, quiz questions, and glossary
  terms — cards are seeded as you complete lessons, new cards enter at a daily cap
  so the queue never floods, four grades (Again/Hard/Good/Easy) schedule by your
  own performance, and the number of cards due is surfaced in the nav and on the
  home hero so returning learners get pulled back into the loop.
- **The essential path (core spine).** A curated 16-lesson fast track — one pivotal
  lesson from every part of the course — with its own page (`#spine`), a home-hero
  banner, and "★ essential" tags in the track view, so 88 lessons feel finishable.
- **Milestone celebrations.** One-time toasts for your first lesson, each phase,
  the essential path, streak marks (3/7/30 days), and 25/50/100% completion.
- **Full-text search.** Ctrl-K (⌘K) now searches the full body of every lesson —
  not just titles — and shows a highlighted snippet of the match in context.
- **Accessibility.** Honors `prefers-reduced-motion` (the animated hero and scroll
  reveals go still), adds a keyboard skip-link, moves focus to the main content on
  every page change, and labels the search dialog and menu for screen readers.
- **Robustness.** A failed content load or a render error now shows a friendly
  "reload" panel instead of a blank white screen.
- **Performance.** All scripts are deferred so the page paints sooner.
- **New Track 15 — "Agent Build-Alongs: Ship Agents That Earn."** Six lessons on
  building money-making agents step by step: the Money-Agent Playbook, four complete
  build-alongs across distinct revenue models (Inbox & Lead-Triage, Content
  Repurposing, Research & Intel, Support Deflection/RAG), and a Package-Price-Sell
  go-to-market lesson. Grounded in the real 2026 stack (Agent SDK, Managed Agents,
  MCP, tool use). Course is now 94 lessons across 15 tracks.
- **Growth & credibility.** A shareable **completion certificate** (live PNG from
  your real progress), **share buttons** on lessons and progress, a downloadable
  **Prompt Pack** of the course's best prompts, and a **Trust & Method** page
  (`#trust`) covering authorship, how facts stay current, and local-only data.
- **SEO / discoverability.** Homepage now emits Open Graph, Twitter Card, and
  Course JSON-LD. A `npm run build` step (`tools/build_seo.js`) prerenders a
  crawlable static page per lesson (real text + canonical + per-lesson OG +
  LearningResource/BreadcrumbList structured data, redirecting humans into the
  app), a `sitemap.xml`, `robots.txt`, and branded 1200×630 share images.
- **Deeper learning.** Missed quiz questions now auto-seed the spaced-review
  queue (closing the quiz → review loop); each lab's "you'll know it worked
  when…" is behind a *try-first, then reveal* gate for active recall; and you can
  swipe between lessons on mobile.
- **Test out (adaptivity).** Each track offers a "⚡ Test out" diagnostic —
  answer a 6-question sample drawn from across the track; score 80%+ and you can
  mark the whole track complete and skip ahead (missed questions feed your review
  queue, so it stays honest).
- **Showcase gallery** (`#showcase`) — a curated, static wall of projects people
  built and shipped after the course. Submissions via a GitHub issue; the owner
  reviews and adds entries to `content/showcase.js`; the SEO build prerenders a
  crawlable `showcase.html`. No backend, no login — proof of work as social proof.
- **Per-lesson OG images.** Every lesson now has its own branded 1200×630 social
  share card (was per-track).

### Verified (checked 2026-08-01 against Anthropic's pages)
- **Plans:** Free $0 · Pro $20/mo ($17 annual) · Max 5× from $100/mo · Max 20× from
  $200/mo · Team $25/seat ($20 annual), Premium seat $125 ($100 annual) ·
  Enterprise $20/seat self-serve or custom.
- **Frontier models:** Claude **Fable 5** (`claude-fable-5`, flagship, GA 2026-06-09),
  **Opus 5**, **Sonnet 5**, **Haiku 4.5**.
- **API (per 1M tokens):** Fable 5 $10/$50 · Opus 5 $5/$25 · Sonnet 5 $3/$15
  (introductory $2/$10 through 2026-08-31) · Haiku 4.5 $1/$5.
- **Limits:** up to 1,000,000-token context (frontier models; Haiku 4.5 is 200k);
  usage metered in 5-hour rolling sessions.
- Corrected model lineup away from third-party "Opus 4.8/Sonnet 4.6" figures, which
  were already stale versus Anthropic's official models page.

## 2026-07-22

### Added
- **AI tutor / grader loop** on every lab — a copy-paste grading rubric prompt and a
  Socratic "coach me when I'm stuck" prompt, turning each lab into produce → grade →
  revise.
- **Durable progress**: one-click Export / Restore of all progress as a JSON backup.
- **Real PWA**: web manifest, offline service worker, installable icons.
- **"Continue where you left off"** now resumes at your last lesson everywhere, and
  the streak counter also credits reading and flashcard days (not just completions).

## 2026-07-21

### Added
- Initial release: 88 lessons across 14 tracks, interactive labs, verified SVG
  diagrams, glossary, cheat sheets, interview bank, and flashcards.
