# AI-Readiness Checker for commerce & restaurant sites (freemium)

Goal: demo at tomorrow's breakfast session. Anyone enters a URL, gets a technical
"can an AI agent actually use this site?" score, then gives an email to receive the
full report with recommendations, and is pointed to a call with us.

## Package (build order)

| # | Deliverable | Status |
|---|-------------|--------|
| 1 | Scanner core: checks + scoring (zero-dependency Node 22) | in progress |
| 2 | Web app: URL form, live dashboard, email gate, lead storage | todo |
| 3 | Report: full HTML report + recommendations, emailed (pluggable sender) | todo |
| 4 | CTA: book-a-call block in dashboard + report + email | todo |
| 5 | Demo hardening: sample sites, rate limit, SSRF guard, timeouts | todo |
| 6 | Blog post | todo (after tool) |
| 7 | Social posts (LinkedIn / X) | todo |
| 8 | Explainer video (script + storyboard, then render) | todo |

## What the scanner checks

Every check returns `pass | warn | fail | info`, a weight, evidence, and a fix.

**A. Can an agent get in? (access)**
- Plain HTTP fetch with a normal browser UA (baseline).
- Same fetch as named AI agents: GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot,
  Claude-User, PerplexityBot, Google-Extended. Compare status and body to baseline.
- Bot-wall detection: 403/429/503, Cloudflare/Akamai/DataDome/PerimeterX/Imperva
  challenge pages, CAPTCHA markers, "verify you are human".
- Remote-machine reality: our scanner runs from a datacenter IP, which is exactly
  what an agent's cloud machine looks like. A site that blocks us blocks agents.
- robots.txt: per-agent allow/disallow, blanket `Disallow: /`, crawl-delay.
- Human browser check (Playwright, optional): does a real headless browser render
  the page, hit a captcha, a cookie wall or a login wall.

**B. Can an agent read the catalog / menu? (content)**
- Server-rendered text vs JS-only shell (raw HTML text length, SPA root markers).
- Structured data: JSON-LD `Product`, `Offer`, `Restaurant`, `Menu`, `MenuItem`,
  microdata, OpenGraph. Price, currency, availability present.
- Catalog endpoints: sitemap(s) with product/menu URLs, Shopify `/products.json`,
  WooCommerce Store API, merchant feeds.
- Restaurants: menu as HTML text vs PDF/image only; hours, address, phone markup.
- Product page sample: pick a product URL from the sitemap and repeat the content checks.

**C. Can an agent act? (actionability)**
- Add-to-cart / order is a real form or link, not only JS click handlers.
- Login or phone-OTP required before browsing prices.
- Agent protocol hints: `llms.txt`, `/.well-known/mcp`, NLWeb, ACP/UCP manifests, API docs.
- Accessible labels on buttons and inputs (agents drive the accessibility tree).

## Scoring
Three sub-scores (Access 40, Content 40, Action 20) -> 0-100 and a band:
`Agent-ready`, `Partly ready`, `Hard for agents`, `Invisible to agents`.
Hard blockers (blanket block of agents, bot wall on baseline fetch) cap the total.

## Product shape
- Free: URL -> live scan -> dashboard with scores and the top 3 findings.
- Gated: email -> full findings, recommendations, emailed HTML report.
- CTA: book a call, shown in the dashboard, the report and the email.
- Storage: SQLite (`node:sqlite`), tables `scans`, `leads`.
- Email: `RESEND_API_KEY` if set, otherwise written to `outbox/` so the demo works offline.

## Open inputs from the team
- Stas Lebitan's project: repo or link, to borrow checks and report design.
- Yesterday's meat-order session: which sites were skipped and why (seed the sample list).
- Booking link, sender address, brand name for the tool.
