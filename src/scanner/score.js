const POINTS = { pass: 1, warn: 0.5, fail: 0 };
const GROUP_WEIGHT = { access: 0.4, content: 0.4, action: 0.2 };

export function score(checks) {
  const groups = {};
  for (const g of Object.keys(GROUP_WEIGHT)) {
    const cs = checks.filter(c => c.group === g && c.status !== 'info');
    const w = cs.reduce((s, c) => s + c.weight, 0);
    groups[g] = w ? Math.round(100 * cs.reduce((s, c) => s + c.weight * POINTS[c.status], 0) / w) : 0;
  }
  let total = Math.round(Object.entries(GROUP_WEIGHT).reduce((s, [g, w]) => s + groups[g] * w, 0));
  const blockers = checks.filter(c => c.status === 'fail' && ['reachable', 'agent-parity'].includes(c.id));
  if (blockers.length) total = Math.min(total, 35);
  const band = total >= 80 ? 'Agent-ready' : total >= 55 ? 'Partly ready' : total >= 30 ? 'Hard for agents' : 'Invisible to agents';
  return { total, groups, band, capped: blockers.length > 0 };
}
