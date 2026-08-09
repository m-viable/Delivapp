# Tracking plan

`events.json` is the spec of record — names, params, and requirements live
there. This document covers the parts a JSON file can't hold: why each event
exists, and the GA4 admin configuration that has to match it.

## Principles

**One event per user intent, not per element.** Every CTA fires `cta_click`
with a `cta_id`, rather than each button getting its own event name. This keeps
the event list short enough to reason about, and makes CTAs comparable across
pages in a single report.

**Identifiers are stable, labels are not.** `cta_id` must survive a copy
rewrite. `cta_text` records what the visitor actually saw, which is what makes
a copy change visible in the data instead of silently resetting a trend line.

**Nothing personal goes into a param.** No email addresses, phone numbers, or
free-text form fields. Beyond the policy problem, GA4 will drop hits it detects
as containing PII, which produces gaps that look like a tracking bug.

## Instrumentation notes

- **`page_view`** — the base snippet sets `send_page_view: false`, so this
  must be fired explicitly on first load. Forgetting it means zero traffic in
  reports, which is the loudest possible failure and therefore the safest
  trade for making SPA route changes correct.
- **`demo_request_start`** — fire on first meaningful interaction (focus or
  first keystroke), once per session per form. Firing on every focus inflates
  the denominator and makes completion rate look worse than it is.
- **`pricing_view`** — fire on intersection at ~50% visibility, not on page
  load, so it means "saw pricing" rather than "loaded a page that has pricing
  somewhere below the fold".
- **`outbound_click`** — send before navigation. On links that leave the page
  immediately, GA4's transport handles the beacon, but a `target="_blank"`
  link is more reliable if the destination allows it.

## GA4 configuration

These have to be set in the GA4 UI; the code alone doesn't create them.

**Key events** (Admin → Events → mark as key event):

- `demo_request_submit` — primary conversion
- `contact_form_submit` — secondary conversion

**Custom dimensions** (Admin → Custom definitions → event-scoped). GA4 does not
report on a custom param until it's registered, and registration is not
retroactive — params collected before registration stay invisible. Register
these on day one:

| Dimension name | Event parameter |
| --- | --- |
| CTA ID | `cta_id` |
| CTA placement | `placement` |
| Business type | `business_type` |
| Link domain | `link_domain` |

**Data settings worth changing from the defaults:**

- Data retention → 14 months. The default of 2 months makes year-over-year
  comparison impossible, and the setting is not retroactive either.
- Internal traffic → define a filter for the office IP and set it to Active,
  otherwise internal browsing sits in the conversion data.
- Unwanted referrals → add the payment or booking provider's domain if the
  demo flow leaves the site and returns, so sessions don't get re-attributed
  away from their real source.

## Adding an event

1. Add it to `events.json` with a description and its params.
2. Call `analytics.track('name', { ... })` from the site.
3. Load the page with `?analytics_debug=1` and confirm the console shows the
   event with no warnings.
4. Check GA4 DebugView for the hit.
5. Register any new param as a custom dimension before the change ships —
   registration is not retroactive.
