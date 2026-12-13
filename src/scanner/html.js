import { visibleText } from './http.js';

export function jsonLd(html) {
  const out = [];
  for (const m of String(html).matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try { out.push(JSON.parse(m[1].trim())); } catch { /* ignore malformed */ }
  }
  const flat = [];
  const walk = n => {
    if (Array.isArray(n)) return n.forEach(walk);
    if (n && typeof n === 'object') { flat.push(n); if (n['@graph']) walk(n['@graph']); if (n.mainEntity) walk(n.mainEntity); if (n.itemListElement) walk(n.itemListElement); if (n.item) walk(n.item); if (n.hasMenuSection) walk(n.hasMenuSection); if (n.hasMenuItem) walk(n.hasMenuItem); }
  };
  walk(out);
  return flat;
}

export const typesOf = nodes => nodes.flatMap(n => [].concat(n['@type'] || [])).map(String);

export function meta(html) {
  const get = re => (String(html).match(re) || [])[1]?.trim();
  return {
    title: get(/<title[^>]*>([\s\S]*?)<\/title>/i),
    description: get(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i) || get(/<meta[^>]+content=["']([^"']*)["'][^>]+name=["']description["']/i),
    canonical: get(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i),
    ogTitle: get(/<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']*)["']/i),
    lang: get(/<html[^>]+lang=["']([^"']+)["']/i),
  };
}

export function links(html, base) {
  const out = new Set();
  for (const m of String(html).matchAll(/<a\s[^>]*href=["']([^"'#]+)["']/gi)) {
    try { out.add(new URL(m[1], base).href); } catch { /* skip */ }
  }
  return [...out];
}

export { visibleText };
