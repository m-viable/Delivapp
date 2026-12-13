/** Minimal robots.txt parser: returns groups and sitemaps. */
export function parseRobots(text) {
  const groups = []; const sitemaps = []; let cur = null; let lastWasAgent = false;
  for (const line of String(text || '').split(/\r?\n/)) {
    const m = line.replace(/#.*/, '').match(/^\s*([A-Za-z-]+)\s*:\s*(.*?)\s*$/);
    if (!m) continue;
    const k = m[1].toLowerCase(); const v = m[2];
    if (k === 'user-agent') {
      if (!cur || !lastWasAgent) { cur = { agents: [], rules: [] }; groups.push(cur); }
      cur.agents.push(v.toLowerCase()); lastWasAgent = true;
    } else {
      lastWasAgent = false;
      if (k === 'sitemap') sitemaps.push(v);
      else if (cur && (k === 'allow' || k === 'disallow')) cur.rules.push({ allow: k === 'allow', path: v });
      else if (cur && k === 'crawl-delay') cur.crawlDelay = Number(v);
    }
  }
  return { groups, sitemaps };
}

/** Is `path` allowed for `agent`? Longest matching rule wins; falls back to the * group. */
export function robotsAllows(parsed, agent, path = '/') {
  const a = agent.toLowerCase();
  const group = parsed.groups.find(g => g.agents.includes(a)) || parsed.groups.find(g => g.agents.includes('*'));
  if (!group) return { allowed: true, rule: null, group: null };
  let best = null;
  for (const r of group.rules) {
    if (!r.path) continue;
    const re = new RegExp('^' + r.path.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\\\$$/, '$'));
    if (re.test(path) && (!best || r.path.length > best.path.length || (r.path.length === best.path.length && r.allow))) best = r;
  }
  return { allowed: best ? best.allow : true, rule: best, group: group.agents.join(',') };
}
