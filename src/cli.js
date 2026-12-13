import { scan } from './scanner/index.js';
const url = process.argv[2];
if (!url) { console.error('usage: node src/cli.js <url> [--no-browser]'); process.exit(1); }
const r = await scan(url, { browser: !process.argv.includes('--no-browser') });
console.log(`${r.host} [${r.siteType}] ${r.score.total}/100 ${r.score.band}  access ${r.score.groups.access} content ${r.score.groups.content} action ${r.score.groups.action}`);
for (const c of r.checks) console.log(`${c.status.toUpperCase().padEnd(5)} ${c.group.padEnd(7)} ${c.title}\n        ${c.evidence}`);
