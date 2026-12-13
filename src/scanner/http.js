import dns from 'node:dns/promises';
import net from 'node:net';

export const BROWSER_UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';

export const AGENTS = [
  { id: 'GPTBot', ua: 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; GPTBot/1.1; +https://openai.com/gptbot' },
  { id: 'OAI-SearchBot', ua: 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; OAI-SearchBot/1.0; +https://openai.com/searchbot' },
  { id: 'ChatGPT-User', ua: 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; ChatGPT-User/1.0; +https://openai.com/bot' },
  { id: 'ClaudeBot', ua: 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; ClaudeBot/1.0; +claudebot@anthropic.com)' },
  { id: 'Claude-User', ua: 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; Claude-User/1.0; +Claude-User@anthropic.com)' },
  { id: 'PerplexityBot', ua: 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; PerplexityBot/1.0; +https://perplexity.ai/perplexitybot)' },
];

function isPrivateIp(ip) {
  if (net.isIPv4(ip)) {
    const [a, b] = ip.split('.').map(Number);
    return a === 10 || a === 127 || a === 0 || (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || (a === 100 && b >= 64 && b <= 127) || a >= 224;
  }
  const v = ip.toLowerCase();
  return v === '::1' || v === '::' || v.startsWith('fc') || v.startsWith('fd') || v.startsWith('fe80') ||
    (v.startsWith('::ffff:') && isPrivateIp(v.slice(7)));
}

/** Normalise user input to an http(s) URL and refuse private/internal targets. */
export async function safeTarget(input) {
  let raw = String(input || '').trim();
  if (!raw) throw new Error('Enter a website address.');
  if (!/^https?:\/\//i.test(raw)) raw = 'https://' + raw;
  let u;
  try { u = new URL(raw); } catch { throw new Error('That does not look like a valid address.'); }
  if (!['http:', 'https:'].includes(u.protocol)) throw new Error('Only http(s) addresses are supported.');
  if (u.username || u.password) throw new Error('Credentials in the address are not allowed.');
  const host = u.hostname;
  if (process.env.SCAN_ALLOW_PRIVATE === '1') { u.hash = ''; return u; }
  if (host === 'localhost' || host.endsWith('.local') || host.endsWith('.internal')) throw new Error('Internal addresses are not allowed.');
  const addrs = net.isIP(host) ? [{ address: host }] : await dns.lookup(host, { all: true }).catch(() => []);
  if (!addrs.length) throw new Error('Could not resolve that domain.');
  if (addrs.some(a => isPrivateIp(a.address))) throw new Error('Internal addresses are not allowed.');
  u.hash = '';
  return u;
}

/** Fetch with timeout and body cap. Never throws: errors come back in `error`. */
export async function get(url, { ua = BROWSER_UA, timeout = 12000, maxBytes = 1_500_000, headers = {} } = {}) {
  const t0 = Date.now();
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), timeout);
  try {
    const res = await fetch(url, {
      signal: ctl.signal, redirect: 'follow',
      headers: { 'user-agent': ua, accept: 'text/html,application/xhtml+xml,application/json;q=0.9,*/*;q=0.8', 'accept-language': 'en-US,en;q=0.9', ...headers },
    });
    const reader = res.body?.getReader();
    const chunks = []; let size = 0;
    while (reader) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.length;
      if (size > maxBytes) { await reader.cancel(); break; }
      chunks.push(value);
    }
    const body = Buffer.concat(chunks).toString('utf8');
    return { ok: res.ok, status: res.status, headers: Object.fromEntries(res.headers), body, finalUrl: res.url, ms: Date.now() - t0 };
  } catch (e) {
    return { ok: false, status: 0, headers: {}, body: '', finalUrl: String(url), ms: Date.now() - t0, error: e.name === 'AbortError' ? 'timeout' : (e.cause?.code || e.message) };
  } finally { clearTimeout(timer); }
}

const WALLS = [
  ['Cloudflare', /cf-chl|challenge-platform|Just a moment\.\.\.|cf-mitigated|Attention Required! \| Cloudflare/i],
  ['Akamai', /akamai(ghost)?|Reference #\d+\.[0-9a-f]+\.\d+/i],
  ['DataDome', /datadome|dd_cookie_test|geo\.captcha-delivery\.com/i],
  ['PerimeterX / HUMAN', /perimeterx|px-captcha|_pxhd|Press & Hold/i],
  ['Imperva / Incapsula', /incapsula|_Incapsula_Resource|Request unsuccessful/i],
  ['reCAPTCHA / hCaptcha', /g-recaptcha|h-captcha|captcha/i],
  ['Generic human check', /verify (that )?you are (a )?human|are you a robot|unusual traffic|access denied|enable javascript and cookies/i],
];

/** Detects a bot wall from a response (status, headers, body). Returns vendor name or null. */
export function detectWall(res) {
  if (res.error) return null;
  const head = JSON.stringify(res.headers || {});
  const sample = (res.body || '').slice(0, 60000);
  const blocked = res.status === 403 || res.status === 429 || res.status === 503 || res.status === 401;
  const small = (res.body || '').length < 15000;
  for (const [name, re] of WALLS) {
    if (name === 'reCAPTCHA / hCaptcha' && !(blocked || (small && /captcha/i.test(sample)))) continue;
    if (name === 'Akamai' && !blocked) continue;
    if ((blocked || small) && (re.test(sample) || re.test(head))) return name;
  }
  if (res.headers?.['cf-mitigated'] === 'challenge') return 'Cloudflare';
  return blocked ? 'Unknown (HTTP ' + res.status + ')' : null;
}

export function visibleText(html) {
  return String(html || '')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ').replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
}
