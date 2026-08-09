#!/usr/bin/env node
/**
 * Verify the Wix -> new site redirect map.
 *
 * For every row in the CSV this checks three things that each fail silently
 * in production if wrong:
 *   1. The old URL returns a permanent redirect (301/308), not a temporary
 *      one — a 302 does not pass ranking signals.
 *   2. It lands on the mapped destination in a single hop. Chains leak equity
 *      and are invisible unless you look at the Location header.
 *   3. The destination itself returns 200, so the map does not point at a
 *      page that was renamed after the map was written.
 *
 * Rows with an empty new_url are expected to 410 (deliberately removed).
 *
 * Usage: node scripts/verify-redirects.mjs [path/to/redirects.csv]
 * Exits non-zero if any row fails, so it can gate a deploy.
 *
 * Requires Node 18+ for global fetch.
 */

import { readFile } from 'node:fs/promises';

const CONCURRENCY = 8;
const TIMEOUT_MS = 15000;
const PERMANENT = new Set([301, 308]);

/**
 * Parse the map. Blank lines and lines starting with # are skipped, as is a
 * leading header row. Only the first two fields matter; anything after the
 * second comma is a free-text note and is left alone.
 */
function parseCsv(text) {
  const rows = [];
  const lines = text.split(/\r?\n/);

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line || line.startsWith('#')) continue;

    const parts = line.split(',');
    const oldUrl = (parts[0] || '').trim();
    const newUrl = (parts[1] || '').trim();

    if (oldUrl === 'old_url') continue; // header

    rows.push({ line: i + 1, oldUrl, newUrl });
  }

  return rows;
}

/** Compare URLs ignoring differences that servers treat as equivalent. */
function normalize(url) {
  try {
    const parsed = new URL(url);
    const path = parsed.pathname.replace(/\/+$/, '') || '/';
    return parsed.protocol + '//' + parsed.host.toLowerCase() + path + parsed.search;
  } catch {
    return url;
  }
}

async function request(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      method: 'GET',
      redirect: 'manual',
      signal: controller.signal,
      headers: { 'user-agent': 'delivapp-redirect-check' }
    });
    // The body is never read; cancel it so sockets are released promptly.
    await res.body?.cancel().catch(() => {});
    return { status: res.status, location: res.headers.get('location') };
  } finally {
    clearTimeout(timer);
  }
}

async function checkRow(row) {
  const problems = [];

  let res;
  try {
    res = await request(row.oldUrl);
  } catch (err) {
    const reason = err.name === 'AbortError' ? `timed out after ${TIMEOUT_MS}ms` : err.message;
    return { ...row, ok: false, problems: [`request failed: ${reason}`] };
  }

  if (!row.newUrl) {
    // Deliberate removal.
    if (res.status !== 410) {
      problems.push(
        res.status === 404
          ? 'returns 404; prefer 410 so the URL is dropped from the index faster'
          : `expected 410 for a removed page, got ${res.status}`
      );
    }
    return { ...row, ok: problems.length === 0, problems };
  }

  if (!PERMANENT.has(res.status)) {
    problems.push(
      res.status >= 300 && res.status < 400
        ? `redirects with ${res.status}; must be 301 to pass ranking signals`
        : `expected 301, got ${res.status}`
    );
  }

  if (res.location) {
    const target = new URL(res.location, row.oldUrl).href;
    if (normalize(target) !== normalize(row.newUrl)) {
      problems.push(`lands on ${target}, expected ${row.newUrl}`);
    }
  } else if (res.status >= 300 && res.status < 400) {
    problems.push('redirect response has no Location header');
  }

  // The destination is checked independently of how we got there, so a
  // correct redirect to a dead page still fails.
  try {
    const dest = await request(row.newUrl);
    if (dest.status >= 300 && dest.status < 400) {
      problems.push(`destination redirects again (${dest.status} -> ${dest.location}); collapse to one hop`);
    } else if (dest.status !== 200) {
      problems.push(`destination returns ${dest.status}`);
    }
  } catch (err) {
    const reason = err.name === 'AbortError' ? `timed out after ${TIMEOUT_MS}ms` : err.message;
    problems.push(`destination unreachable: ${reason}`);
  }

  return { ...row, ok: problems.length === 0, problems };
}

/** Run checks with a bounded number in flight so we do not hammer the origin. */
async function mapLimited(items, limit, fn) {
  const results = new Array(items.length);
  let next = 0;

  async function worker() {
    while (next < items.length) {
      const index = next++;
      results[index] = await fn(items[index]);
    }
  }

  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return results;
}

async function main() {
  const path = process.argv[2] || 'seo/redirects.csv';

  let text;
  try {
    text = await readFile(path, 'utf8');
  } catch (err) {
    console.error(`Could not read ${path}: ${err.message}`);
    process.exit(2);
  }

  const rows = parseCsv(text);
  if (rows.length === 0) {
    console.error(`No redirect rows found in ${path}. Nothing to verify.`);
    process.exit(2);
  }

  console.log(`Checking ${rows.length} redirect${rows.length === 1 ? '' : 's'} from ${path}\n`);

  const results = await mapLimited(rows, CONCURRENCY, checkRow);
  const failures = results.filter((r) => !r.ok);

  for (const result of results) {
    if (result.ok) {
      console.log(`  ok    ${result.oldUrl}`);
    } else {
      console.log(`  FAIL  ${result.oldUrl}  (line ${result.line})`);
      for (const problem of result.problems) {
        console.log(`          ${problem}`);
      }
    }
  }

  console.log(`\n${results.length - failures.length}/${results.length} passed`);

  if (failures.length > 0) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(2);
});
