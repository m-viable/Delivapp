import { createRequire } from 'node:module';
import { detectWall, visibleText } from './http.js';

const require = createRequire(import.meta.url);

/** Human-browser check with Playwright. Optional: returns {skipped} when unavailable. */
export async function browserCheck(url, { timeout = 20000 } = {}) {
  let chromium;
  try { ({ chromium } = require('playwright')); } catch { return { skipped: 'playwright not installed' }; }
  let browser;
  try {
    browser = await chromium.launch({ args: ['--no-sandbox'] });
    const page = await (await browser.newContext({ viewport: { width: 1366, height: 800 }, locale: 'en-US' })).newPage();
    const t0 = Date.now();
    const resp = await page.goto(url, { waitUntil: 'networkidle', timeout }).catch(async e => {
      if (/Timeout/i.test(e.message)) return page.goto(url, { waitUntil: 'domcontentloaded', timeout }).catch(() => null);
      return null;
    });
    await page.waitForTimeout(1500);
    const html = await page.content();
    const text = await page.evaluate(() => document.body?.innerText || '');
    const overlay = await page.evaluate(() => {
      const els = [...document.querySelectorAll('body *')].filter(e => {
        const s = getComputedStyle(e);
        const r = e.getBoundingClientRect();
        return (s.position === 'fixed' || s.position === 'sticky') && r.width > innerWidth * 0.6 && r.height > innerHeight * 0.5 && s.visibility !== 'hidden' && s.display !== 'none';
      });
      return els.length ? (els[0].innerText || '').slice(0, 120).replace(/\s+/g, ' ') : null;
    }).catch(() => null);
    const links = await page.evaluate(() => document.querySelectorAll('a[href]').length).catch(() => 0);
    const res = { status: resp?.status() ?? 0, headers: {}, body: html };
    return {
      status: res.status, ms: Date.now() - t0, renderedTextLength: text.trim().length, links,
      wall: detectWall({ ...res, body: html.slice(0, 60000) }), overlay,
      visibleTextSample: visibleText(html).slice(0, 300),
    };
  } catch (e) {
    return { error: e.message.split('\n')[0] };
  } finally { await browser?.close().catch(() => {}); }
}
