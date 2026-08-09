# Delivapp — Analytics & SEO Setup

This repository holds the analytics and SEO configuration for the Delivapp site.
It is **not** the site codebase — the assets here are deliberately
platform-agnostic so they can be dropped into a custom app, Webflow, or
WordPress without rework.

## What's here

| Path | Purpose |
| --- | --- |
| `analytics/ga4-snippet.html` | GA4 base tag with Consent Mode v2 defaults. Paste into `<head>`. |
| `analytics/tracking-plan.md` | The human-readable event spec: what we track and why. |
| `analytics/events.json` | The same spec, machine-readable. `track.js` validates against it in debug mode, so instrumentation and docs can't drift unnoticed. |
| `analytics/track.js` | Thin vendor-neutral wrapper that validates and fires events. |
| `seo/robots.txt` | Production `robots.txt`, ready to serve at the site root. |
| `seo/redirects.csv` | Old (Wix) URL → new URL map. Source of truth for the migration. |
| `scripts/verify-redirects.mjs` | Checks every row in `redirects.csv` actually 301s to a live page. |
| `docs/search-console.md` | Search Console + sitemap setup and post-migration checks. |

## Placeholders you need to fill in

These are the only values that need real data before anything ships. Each is
marked in-file with the same token so you can grep for them:

- `G-XXXXXXXXXX` — the GA4 Measurement ID (Admin → Data Streams → Web).
- `https://www.delivapp.com` — the production origin, if that is not the final
  domain. It appears in `seo/robots.txt` and `docs/search-console.md`.

```sh
grep -rn 'G-XXXXXXXXXX\|www.delivapp.com' .
```

## Assumptions

Recorded so they are easy to correct rather than silently inherited:

1. **GA4 is the analytics destination**, installed via the direct `gtag.js`
   snippet rather than Google Tag Manager. If a GTM container already exists,
   `analytics/track.js` still works — it pushes to `dataLayer` either way — but
   the base snippet should be swapped for the GTM container snippet.
2. **The site moved off Wix**, so old URLs need redirects to preserve rankings.
   `seo/redirects.csv` is empty of real rows until the Wix URL inventory is
   exported.
3. **Consent Mode defaults to denied** for ad storage and granted for analytics
   storage in non-EEA regions. Adjust in the snippet if legal requires stricter
   defaults.

## Verifying redirects

```sh
node scripts/verify-redirects.mjs seo/redirects.csv
```

Exits non-zero if any row fails, so it can be wired into CI once the map is
populated.
