# Search Console & sitemap setup

Replace `www.delivapp.com` throughout if the production origin differs.

## 1. Verify the property

Add a **Domain property** (`delivapp.com`), not a URL-prefix property. A domain
property covers every subdomain and both protocols, so `http://`, `https://`,
`www`, and any staging or app subdomain report in one place. URL-prefix
properties silently exclude everything they don't literally match, which is the
usual reason post-migration data looks like it's missing.

Verification is a DNS TXT record at the registrar. That is the one method
independent of the site platform, so it survives the migration — the Wix
meta-tag verification does not.

Keep the **old Wix property verified** too. Its data is where the redirect
inventory comes from, and it's the only place the migration's crawl errors show
up.

## 2. Submit the sitemap

Search Console → Sitemaps → submit `sitemap.xml`.

What the sitemap must contain:

- Only canonical, indexable, 200-returning URLs. A sitemap listing redirects or
  noindex pages trains Google to trust it less.
- Absolute URLs on the production origin, matching the canonical tags exactly —
  same protocol, same `www` or non-`www`, same trailing-slash convention.
- Honest `<lastmod>` values, or none at all. A build that stamps every page with
  the deploy date makes the field meaningless and it gets ignored.

Old Wix URLs must **not** appear. They are covered by redirects, and listing
them asks Google to index pages that no longer exist.

## 3. Post-migration checks

Run these in order. The first three are same-day; the rest are the following
weeks.

**Day of cutover**

- [ ] `curl -sI https://www.delivapp.com/robots.txt` returns 200 and the body is
      the file in `seo/robots.txt` — not a Wix default, and not the staging
      version with a site-wide `Disallow: /`.
- [ ] `node scripts/verify-redirects.mjs seo/redirects.csv` passes on every row.
- [ ] Spot-check five high-traffic pages for a `<link rel="canonical">` pointing
      at themselves on the new origin.
- [ ] URL Inspection → Test Live URL on the homepage and one deep page.
      Confirm "URL is available to Google" and that the rendered HTML contains
      the real content, not an empty shell.

**Week 1**

- [ ] Coverage → Pages: watch for a spike in "Not found (404)". Any 404 with
      inbound traffic is a row missing from `redirects.csv`.
- [ ] Confirm GA4 is receiving traffic on the new origin (Realtime, then
      DebugView for events).
- [ ] Check "Page with redirect" counts fall as Google re-crawls. They should
      trend down, not accumulate.

**Weeks 2–6**

- [ ] Performance → compare the new property's clicks and impressions against
      the old property's final weeks. A 10–20% dip that recovers within a month
      or two is normal for a platform migration; a dip that keeps deepening
      means redirects or canonicals are wrong.
- [ ] Old property → Coverage: indexed URLs should shrink toward zero as the
      redirects are processed. If they stay flat, the redirects aren't being
      served or aren't 301.
- [ ] Core Web Vitals: the new stack gets its own baseline. Field data needs
      ~28 days before the report is meaningful, so don't read anything into it
      before then.

## 4. Things that quietly break during a Wix migration

- **Trailing slashes.** Wix and most modern hosts disagree. Pick one, enforce it
  in canonicals, redirects, and the sitemap, and make sure the other form
  redirects rather than serving duplicate content.
- **The blog path.** Wix serves posts under `/post/<slug>`. Almost every new
  stack uses `/blog/<slug>`. Every post needs a row in the redirect map.
- **Wix's `?lang=` parameters** on multilingual sites become indexed duplicates
  unless they're redirected or canonicalised.
- **Verification tokens.** The Wix-issued Search Console meta tag and any
  Google Ads or Merchant Center verification disappear with the old site. DNS
  verification avoids this for Search Console; the others need re-doing.
