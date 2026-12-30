/* ============================================================================
   LIVING CURRENCY ENGINE  —  every volatile fact in one place.
   The #current page and each lesson's "Verified" badge read from here.
   When a price, model, or limit changes: edit the value + its asOf date here,
   add a line to CHANGELOG.md, and the whole course updates itself.
   Last full review: 2026-12-30. Sources are Anthropic's own pages (below).
   ============================================================================ */
window.FACTS = {
  reviewed: "2026-12-30",     // date this file was last checked end-to-end
  staleDays: 120,             // a fact older than this is auto-flagged "review due"
  sources: {
    pricing: "https://claude.com/pricing",
    models:  "https://platform.claude.com/docs/en/models/overview",
    docs:    "https://platform.claude.com/docs/en/release-notes/overview",
    apiprice:"https://platform.claude.com/docs/en/about-claude/pricing",
    migrate: "https://platform.claude.com/docs/en/models/opus-5-6/migration-guide",
    structured:"https://platform.claude.com/docs/en/build-with-claude/structured-outputs/troubleshooting",
    async:   "https://platform.claude.com/docs/en/agents-and-tools/tool-use/async-tools",
    retire:  "https://platform.claude.com/docs/en/about-claude/model-deprecations",
    duet:    "https://support.claude.com/en/articles/17631495-get-started-with-claude-duet",
    code:    "https://code.claude.com/docs/en/overview",
    news:    "https://claude.com/changelog",
    mcp:     "https://py.sdk.modelcontextprotocol.io/v2/migration/"
  },
  // how the guarantee works — shown at the top of the Current facts page
  promise: "Every price, model name, and limit in this course lives in one file, each stamped with the date it was last checked against Anthropic's own pages. Anything past its review window is flagged automatically — so the course tells on itself the moment it starts to age.",
  groups: [
    { id:"plans", title:"Plans & pricing", icon:"💳", items:[
      {k:"free", label:"Free", value:"$0", asOf:"2026-12-30", src:"pricing", note:"Web search, file creation, code execution, Artifacts, memory, plus Docs, Slides, Sheets and Design. Sonnet 5.6 is the default model; Opus is not included. No Claude Code. Usage is limited every 5 hours and every week."},
      {k:"pro", label:"Pro", value:"$20/mo · $17/mo annual", asOf:"2026-12-30", src:"pricing", note:"More usage than Free, Opus, Claude Code, Projects and Claude Duet. Fable is available with usage credits. No monthly API credits."},
      {k:"max5", label:"Max", value:"$100/mo", asOf:"2026-12-30", src:"pricing", note:"5× Pro usage every 5 hours and every week, Fable up to half the weekly limit, early access, priority at busy times, and $100/month of Claude API credits."},
      {k:"max20", label:"Ultra", value:"$200/mo", asOf:"2026-12-30", src:"pricing", note:"No 5-hour limit for verified accounts, 10× Pro usage every week, $200/month of API credits."},
      {k:"team", label:"Team", value:"$25/seat/mo · $20 annual", asOf:"2026-12-30", src:"pricing", note:"2–150 seats. Premium seat $125/mo ($100 annual). Up to $500/month of pooled API credits, SSO, central billing."},
      {k:"ent", label:"Enterprise", value:"$20/seat billed annually + usage at API rates", asOf:"2026-12-30", src:"pricing", note:"20-seat minimum. SCIM, audit logs, custom data retention, HIPAA-ready offering."}
    ]},
    { id:"models", title:"Frontier model lineup", icon:"🧠", items:[
      {k:"opus55", label:"Claude Opus 5.6", value:"claude-opus-5-6 — start here", asOf:"2026-12-30", src:"models", note:"Anthropic's advice: if unsure, start here for most workloads. 1M context, 128k max output, knowledge to Oct 2026. Thinking is always on; default effort is medium. Published 2026-12-21, same price as Opus 5.5."},
      {k:"fable51", label:"Claude Fable 5.2", value:"claude-fable-5-2 — most capable", asOf:"2026-12-30", src:"models", note:"For demanding reasoning and long-horizon agentic work, or when Opus 5.6 at higher effort still falls short on your evals. Default effort high. Cheaper than Fable 5.1 was ($10/$50). Released 2026-11-09. Mythos 5.2 is limited to verified organizations."},
      {k:"sonnet55", label:"Claude Sonnet 5.6", value:"claude-sonnet-5-6", asOf:"2026-12-30", src:"models", note:"The best combination of speed and intelligence, and the default on the Free plan. 1M context, 128k output. Thinking is now always on and default effort dropped from high to medium. Published 2026-12-21."},
      {k:"haiku55", label:"Claude Haiku 5.5", value:"claude-haiku-5-5 — fastest & cheapest", asOf:"2026-12-30", src:"models", note:"High-volume, latency-sensitive work: classification, extraction, routing. 1M context, 128k output, default effort medium."}
    ]},
    { id:"api", title:"API price · per million tokens", icon:"🔌", items:[
      {k:"api_opus", label:"Opus 5.6", value:"$4 in · $20 out", asOf:"2026-12-30", src:"apiprice", note:"Cache reads $0.20 (0.05×), 5-minute writes $5. Batch is half price. Fast mode $8 / $40 where available."},
      {k:"api_fable", label:"Fable 5.2", value:"$8 in · $40 out", asOf:"2026-12-30", src:"apiprice", note:"Cache reads $0.20 (0.025×), 5-minute writes $10. Batch is half price. Fast mode $16 / $80."},
      {k:"api_sonnet", label:"Sonnet 5.6", value:"$2 in · $10 out", asOf:"2026-12-30", src:"apiprice", note:"Cache reads $0.10 (0.05×), 5-minute writes $2.50. Batch is half price."},
      {k:"api_haiku", label:"Haiku 5.5", value:"from $0.10 in · $0.50 out", asOf:"2026-12-30", src:"apiprice", note:"For prompts up to 100k tokens; $0.50 / $2.50 above that. Cache reads 0.1×."}
    ]},
    { id:"surfaces", title:"Surfaces, tools & limits", icon:"🧰", items:[
      {k:"code", label:"Claude Code", value:"Included from Pro up", asOf:"2026-12-30", src:"code", note:"Terminal, IDE, desktop and web. The terminal now starts in auto permission mode; press Shift+Tab for ask-first. Custom commands have been merged into skills. From 2027-02-16 auto mode needs version 2.1.345 or later."},
      {k:"cowork",  label:"Cowork + chat",       value:"One app",                                 asOf:"2026-11-03", src:"pricing", note:"Cowork and chat are a single app; escalate from a question to agentic work on your files in one thread."},
      {k:"makers", label:"Docs · Slides · Sheets · Design", value:"Generally available", asOf:"2026-12-30", src:"news", note:"Sheets, Whiteboards and Motion left beta on 2026-12-17. Design moved inside Claude on 2026-12-14 and the separate site closed."},
      {k:"duet", label:"Claude Duet", value:"Out of preview · Pro and up", asOf:"2026-12-30", src:"duet", note:"A proactive agent: it watches the apps you connect, starts work without being asked and checks before important actions. Pro, Max, Ultra and Team, at no extra cost. Not yet in the EEA, UK or Switzerland."},
      {k:"stop", label:"Structured output exits", value:"schema_enforcement_failed", asOf:"2026-12-30", src:"structured", note:"New stop reason on models after 5.5: HTTP 200, but the JSON may be empty or cut off. Parse only when stop_reason is end_turn."},
      {k:"async", label:"Async tools", value:"GA on the Messages API", asOf:"2026-12-30", src:"async", note:"Answer a slow tool call with status «running» and Claude keeps working; send the real result later. Opus 4.8 and newer."},
      {k:"retire", label:"Next retirement", value:"Opus 4.5 · 2027-01-22", asOf:"2026-12-30", src:"retire", note:"Sonnet 4.5 already retired on 2026-11-30; calls to it now fail. Dispatch in Cowork retired on 2026-12-11."},
      {k:"chrome",  label:"Claude in Chrome",     value:"GA · all paid plans",                     asOf:"2026-11-03", src:"docs",    note:"Autonomous in-browser actions with safety classifiers and prompt-injection defenses."},
      {k:"agentapi",label:"Agent APIs (GA)",      value:"Computer Use · Skills · Files",           asOf:"2026-11-03", src:"docs",    note:"Production agents drive a computer / browser, load custom Skills, and store documents via the Files API (Files and Skills need no beta header)."},
      {k:"apiver", label:"API version", value:"2026-10-21", asOf:"2026-12-30", src:"migrate", note:"Removes temperature, top_p and top_k (a 400 on every model). On the 5.6 models these are also 400s: disabling thinking, budget_tokens, prefilled replies, forced tool_choice, and editing earlier turns once thinking blocks are sent back."},
      {k:"skillstd",label:"Agent Skills standard", value:"Donated to the Agentic AI Foundation (2026-10-22)", asOf:"2026-11-03", src:"news", note:"Anthropic handed the open SKILL.md standard (agentskills.io) to the Linux Foundation's AAIF, alongside MCP. Existing SKILL.md files keep working."},
      {k:"mcpsdk",  label:"MCP Python SDK",       value:"mcp 2.x (2.3.0)",                         asOf:"2026-11-03", src:"mcp",     note:"FastMCP was renamed MCPServer (from mcp.server.mcpserver import MCPServer); the old mcp.server.fastmcp import fails on 2.x."},
      {k:"projects",label:"Projects (rebuilt)",   value:"Parallel threads · shared memory · libraries", asOf:"2026-10-23", src:"docs", note:"Long-running work: run threads in parallel, share memory across them, and reuse a project library."},
      {k:"context", label:"Context window", value:"Up to 1,000,000 tokens", asOf:"2026-12-30", src:"models", note:"Opus 5.6, Fable 5.2, Sonnet 5.6 and Haiku 5.5 all carry the full 1M-token window, about 555k words on the current tokenizer (older models fit about 750k)."},
      {k:"session", label:"Usage window", value:"5-hour and weekly limits", asOf:"2026-12-30", src:"pricing", note:"Limits reset every 5 hours, with a weekly cap on top. Ultra removes the 5-hour limit for verified accounts."}
    ]}
  ]
};
