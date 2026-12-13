import { safeTarget } from './http.js';
import { gather, runChecks, detectSiteType } from './checks.js';
import { browserCheck } from './browser.js';
import { score } from './score.js';

export async function scan(input, { siteType, browser = true } = {}) {
  const target = await safeTarget(input);
  const ctx = await gather(target, { browser: browser ? browserCheck : null });
  const type = siteType || detectSiteType(ctx);
  const checks = runChecks(ctx, type);
  return {
    url: target.href, host: target.hostname, siteType: type, scannedAt: new Date().toISOString(),
    score: score(checks), checks,
    agents: ctx.agents.map(a => ({ id: a.id, status: a.res.status, wall: a.wall, ms: a.res.ms })),
    sampleUrl: ctx.sampleUrl,
  };
}
