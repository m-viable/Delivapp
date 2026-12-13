import { AGENTS, BROWSER_UA, detectWall, get, visibleText } from './http.js';
import { parseRobots, robotsAllows } from './robots.js';
import { jsonLd, links, meta, typesOf } from './html.js';

const C = (id, group, title, status, weight, evidence, fix) => ({ id, group, title, status, weight, evidence, fix: fix || null });

const PRODUCT_PATH = /\/(products?|p|item|items|shop|store|catalog|collections?\/[^/]+\/products|menu|dish|dishes|food|product-page)\b|\/[^/]*-p-\d+|\/dp\//i;
const ORDER_PLATFORMS = /(wolt\.com|10bis\.co\.il|tenbis|mishloha|ubereats|doordash|grubhub|toasttab|olo\.com|chownow|deliveroo|justeat|just-eat|opentable|tabit|ontopo|gloria|slice\.com|menulog)/i;

/** Build the shared context: all network fetches happen once, here. */
export async function gather(target, { browser } = {}) {
  const origin = target.origin;
  const [home, ...agentRes] = await Promise.all([
    get(target.href),
    ...AGENTS.map(a => get(target.href, { ua: a.ua })),
  ]);
  const agents = AGENTS.map((a, i) => ({ ...a, res: agentRes[i], wall: detectWall(agentRes[i]) }));
  const robotsRes = await get(origin + '/robots.txt', { timeout: 8000 });
  const robots = robotsRes.ok && !/<html/i.test(robotsRes.body.slice(0, 300)) ? parseRobots(robotsRes.body) : null;

  const sitemapUrls = robots?.sitemaps?.length ? robots.sitemaps.slice(0, 2) : [origin + '/sitemap.xml'];
  let sitemap = null;
  for (const s of sitemapUrls) {
    const r = await get(s, { timeout: 10000, maxBytes: 3_000_000 });
    if (r.ok && /<(urlset|sitemapindex)/i.test(r.body)) {
      let body = r.body; let locs = [...body.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map(m => m[1]);
      const child = /<sitemapindex/i.test(body) ? locs.find(l => /product|menu|item|shop|catalog/i.test(l)) || locs[0] : null;
      if (child) {
        const cr = await get(child, { timeout: 10000, maxBytes: 3_000_000 });
        if (cr.ok) locs = [...cr.body.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map(m => m[1]);
      }
      sitemap = { url: s, urls: locs, isIndex: !!child };
      break;
    }
  }

  const [shopify, woo, llms, wkMcp, wkAi, wkNlweb] = await Promise.all([
    get(origin + '/products.json?limit=3', { timeout: 8000 }),
    get(origin + '/wp-json/wc/store/v1/products?per_page=3', { timeout: 8000 }),
    get(origin + '/llms.txt', { timeout: 8000 }),
    get(origin + '/.well-known/mcp.json', { timeout: 8000 }),
    get(origin + '/.well-known/ai-plugin.json', { timeout: 8000 }),
    get(origin + '/.well-known/nlweb.json', { timeout: 8000 }),
  ]);

  const homeLinks = links(home.body, home.finalUrl || target.href);
  const sameHost = u => { try { return new URL(u).hostname.replace(/^www\./, '') === target.hostname.replace(/^www\./, ''); } catch { return false; } };
  const candidates = [...(sitemap?.urls || []), ...homeLinks].filter(sameHost).filter(u => PRODUCT_PATH.test(new URL(u).pathname) && new URL(u).pathname.length > 8);
  const sampleUrl = candidates.find(u => /\/products?\/[^/]+|\/dp\/|\/item/i.test(u)) || candidates[0] || null;
  const sample = sampleUrl ? await get(sampleUrl) : null;

  const bro = browser ? await browser(target.href) : { skipped: 'disabled' };
  return { target, origin, home, agents, robots, robotsRes, sitemap, shopify, woo, llms, wkMcp, wkAi, wkNlweb, homeLinks, sampleUrl, sample, bro };
}

const jsonOk = r => { try { return r.ok && JSON.parse(r.body); } catch { return false; } };
const isText = r => r.ok && !/^\s*<(!doctype|html)/i.test(r.body) && r.body.trim().length > 20;

export function detectSiteType(ctx) {
  const text = (ctx.home.body || '').toLowerCase();
  const rest = (text.match(/\b(menu|reservation|reserve a table|order online|delivery|takeaway|restaurant|bistro|cafe|kitchen|תפריט|משלוח|מסעדה)\b/g) || []).length;
  const shop = (text.match(/\b(add to cart|add to basket|shop|cart|checkout|products?|collection|הוסף לסל|עגלה)\b/g) || []).length;
  const types = typesOf(jsonLd(ctx.home.body));
  if (types.some(t => /Restaurant|FoodEstablishment|CafeOrCoffeeShop|Bakery|Menu/i.test(t))) return 'restaurant';
  if (types.some(t => /Product|OnlineStore|Store/i.test(t))) return 'ecommerce';
  return rest > shop ? 'restaurant' : 'ecommerce';
}

export function runChecks(ctx, siteType) {
  const out = [];
  const { home, agents, robots, sitemap } = ctx;
  const homeWall = detectWall(home);

  // ---- ACCESS ----
  if (home.error) {
    out.push(C('reachable', 'access', 'Site reachable from a cloud machine', 'fail', 10, `Request failed: ${home.error}`, 'Make sure the site answers from data-center networks, not only from consumer IPs.'));
  } else if (homeWall) {
    out.push(C('reachable', 'access', 'Site reachable from a cloud machine', 'fail', 10, `Blocked by a bot wall (${homeWall}), HTTP ${home.status}. This is what an agent running on a remote machine sees.`, 'Allow-list verified AI agents (OpenAI, Anthropic, Perplexity publish IP ranges and signatures) in your WAF / bot-management rules.'));
  } else if (!home.ok) {
    out.push(C('reachable', 'access', 'Site reachable from a cloud machine', 'fail', 10, `HTTP ${home.status} on the home page.`, 'Fix the error response for the home page.'));
  } else {
    out.push(C('reachable', 'access', 'Site reachable from a cloud machine', 'pass', 10, `HTTP ${home.status} in ${home.ms} ms from a data-center IP.`));
  }

  const blocked = agents.filter(a => a.wall || a.res.status === 403 || a.res.status === 429 || a.res.status === 0);
  const baselineGood = home.ok && !homeWall;
  if (!baselineGood) {
    out.push(C('agent-parity', 'access', 'AI agent user-agents are served like a browser', 'fail', 12, 'Could not even load the page as a normal browser, so agents are blocked too.', 'Resolve the block first (see above).'));
  } else if (blocked.length === 0) {
    out.push(C('agent-parity', 'access', 'AI agent user-agents are served like a browser', 'pass', 12, `All ${agents.length} agent identities got the page (${agents.map(a => a.id).join(', ')}).`));
  } else if (blocked.length === agents.length) {
    out.push(C('agent-parity', 'access', 'AI agent user-agents are served like a browser', 'fail', 12, `Browser gets the page but every AI agent identity is refused (${blocked.map(a => `${a.id}: ${a.wall || 'HTTP ' + a.res.status}`).join('; ')}).`, 'Your firewall treats AI agents as hostile bots. Allow OpenAI (GPTBot, OAI-SearchBot, ChatGPT-User), Anthropic (ClaudeBot, Claude-User) and PerplexityBot.'));
  } else {
    out.push(C('agent-parity', 'access', 'AI agent user-agents are served like a browser', 'warn', 12, `Refused for: ${blocked.map(a => `${a.id} (${a.wall || 'HTTP ' + a.res.status})`).join(', ')}.`, 'Allow the refused agents in your bot-management rules.'));
  }

  if (!robots) {
    out.push(C('robots', 'access', 'robots.txt lets AI agents in', 'info', 6, 'No robots.txt found. Agents are allowed by default.', 'Add a robots.txt that points to your sitemap and states your AI-agent policy explicitly.'));
  } else {
    const verdicts = AGENTS.map(a => ({ id: a.id, ...robotsAllows(robots, a.id, '/') }));
    const no = verdicts.filter(v => !v.allowed);
    const allBlocked = no.length === verdicts.length;
    out.push(C('robots', 'access', 'robots.txt lets AI agents in', allBlocked ? 'fail' : no.length ? 'warn' : 'pass', 6,
      no.length ? `Disallowed for: ${no.map(v => v.id).join(', ')}.` : 'No AI agent is disallowed from the home page.',
      no.length ? 'Remove the Disallow rules for agents that should shop on your behalf (user-initiated agents like ChatGPT-User and Claude-User are not training crawlers).' : null));
  }

  const b = ctx.bro;
  if (b.skipped) {
    out.push(C('human-browser', 'access', 'A real browser can load and use the page', 'info', 6, `Not run (${b.skipped}).`));
  } else if (b.error) {
    out.push(C('human-browser', 'access', 'A real browser can load and use the page', 'warn', 6, `Browser load failed: ${b.error}`, 'Check that the page loads reliably in a headless browser.'));
  } else if (b.wall) {
    out.push(C('human-browser', 'access', 'A real browser can load and use the page', 'fail', 6, `A headless browser from a data-center IP hit a wall (${b.wall}).`, 'Agents that drive a browser will hit the same wall. Use verified-bot allow-listing instead of blanket challenges.'));
  } else if (b.overlay) {
    out.push(C('human-browser', 'access', 'A real browser can load and use the page', 'warn', 6, `A full-page overlay covers the content: "${b.overlay}".`, 'Make cookie / region / age pop-ups dismissible with a single labelled button and keep content in the DOM.'));
  } else {
    out.push(C('human-browser', 'access', 'A real browser can load and use the page', 'pass', 6, `Rendered in ${b.ms} ms with ${b.links} links and ${b.renderedTextLength} characters of text.`));
  }

  // ---- CONTENT ----
  const rawText = visibleText(home.body);
  const nodes = jsonLd(home.body);
  const sampleNodes = ctx.sample?.ok ? jsonLd(ctx.sample.body) : [];
  const types = typesOf([...nodes, ...sampleNodes]);
  const spa = /id=["'](root|app|__next|__nuxt)["']/i.test(home.body);
  const rendered = b.renderedTextLength;
  if (!baselineGood) {
    out.push(C('server-rendered', 'content', 'Content is in the HTML, not only built by JavaScript', 'fail', 10, 'No page content could be read.', null));
  } else if (rendered && rendered > 800 && rawText.length < rendered * 0.25) {
    out.push(C('server-rendered', 'content', 'Content is in the HTML, not only built by JavaScript', 'fail', 10, `Plain fetch sees ${rawText.length} characters; a browser sees ${rendered}. Simple agents see an empty shell.`, 'Server-render (SSR/SSG) the catalog or menu pages so the text is in the first HTML response.'));
  } else if (rawText.length < 300) {
    out.push(C('server-rendered', 'content', 'Content is in the HTML, not only built by JavaScript', spa ? 'fail' : 'warn', 10, `Only ${rawText.length} characters of readable text in the HTML${spa ? ' (single-page app shell)' : ''}.`, 'Server-render the catalog or menu pages so agents that do not run JavaScript can read them.'));
  } else {
    out.push(C('server-rendered', 'content', 'Content is in the HTML, not only built by JavaScript', 'pass', 10, `${rawText.length} characters of readable text in the first HTML response.`));
  }

  const wantTypes = siteType === 'restaurant' ? /Restaurant|FoodEstablishment|Menu|MenuItem|CafeOrCoffeeShop|Bakery/i : /Product|Offer|ItemList/i;
  const found = [...new Set(types)].filter(t => wantTypes.test(t));
  out.push(C('structured-data', 'content', siteType === 'restaurant' ? 'Restaurant / menu structured data (schema.org)' : 'Product structured data (schema.org JSON-LD)',
    found.length ? 'pass' : types.length ? 'warn' : 'fail', 12,
    found.length ? `Found: ${found.join(', ')}.` : types.length ? `Only generic types found (${[...new Set(types)].slice(0, 5).join(', ')}), none for ${siteType === 'restaurant' ? 'menu / restaurant' : 'products'}.` : 'No JSON-LD structured data found.',
    siteType === 'restaurant' ? 'Add schema.org Restaurant, Menu, MenuSection and MenuItem (with name, description, price) as JSON-LD.' : 'Add schema.org Product with Offer (price, priceCurrency, availability) as JSON-LD on every product page.'));

  if (siteType !== 'restaurant') {
    const prod = [...nodes, ...sampleNodes].find(n => [].concat(n['@type'] || []).includes('Product'));
    if (!ctx.sampleUrl) {
      out.push(C('price-availability', 'content', 'Price, currency and stock are machine-readable', 'warn', 8, 'Could not find a product page to sample.', 'Expose product URLs in a sitemap and link to them from the home page.'));
    } else if (!prod) {
      out.push(C('price-availability', 'content', 'Price, currency and stock are machine-readable', 'fail', 8, `Sampled ${ctx.sampleUrl}: no Product markup.`, 'Add Product + Offer JSON-LD with price, priceCurrency and availability.'));
    } else {
      const offer = [].concat(prod.offers || [])[0] || {};
      const has = { price: offer.price ?? offer.lowPrice, currency: offer.priceCurrency, availability: offer.availability };
      const missing = Object.entries(has).filter(([, v]) => v == null || v === '').map(([k]) => k);
      out.push(C('price-availability', 'content', 'Price, currency and stock are machine-readable', missing.length ? 'warn' : 'pass', 8,
        missing.length ? `Sampled product has Product markup but is missing: ${missing.join(', ')}.` : `Sampled product exposes price ${has.price} ${has.currency} and availability.`,
        missing.length ? 'Complete the Offer: price, priceCurrency and availability.' : null));
    }
  } else {
    const menuLinks = ctx.homeLinks.filter(u => /menu|תפריט/i.test(u));
    const pdfOnly = menuLinks.length > 0 && menuLinks.every(u => /\.(pdf|jpe?g|png)(\?|$)/i.test(u));
    const hasMenuWords = /menu|תפריט/i.test(rawText);
    out.push(C('menu-text', 'content', 'Menu is readable text (not a PDF or image)', pdfOnly ? 'fail' : menuLinks.length || hasMenuWords ? 'pass' : 'warn', 10,
      pdfOnly ? `Menu links point only to files (${menuLinks.slice(0, 2).join(', ')}).` : menuLinks.length ? `HTML menu page linked: ${menuLinks[0]}.` : hasMenuWords ? 'Menu text appears on the page.' : 'No menu link or menu text found on the home page.',
      'Publish the menu as HTML text with item names, descriptions and prices. PDFs and photos of menus are opaque to most agents.'));
    const hasHours = /openingHours|OpeningHoursSpecification/i.test(home.body) || types.some(t => /Restaurant|LocalBusiness/i.test(t));
    out.push(C('hours-address', 'content', 'Hours, address and phone are marked up', hasHours ? 'pass' : 'warn', 6, hasHours ? 'Opening hours / business markup present.' : 'No machine-readable opening hours or address.', 'Add LocalBusiness / Restaurant JSON-LD with openingHoursSpecification, address and telephone.'));
  }

  const shopifyOk = jsonOk(ctx.shopify)?.products;
  const wooOk = Array.isArray(jsonOk(ctx.woo));
  const urlCount = sitemap?.urls?.length || 0;
  const prodUrls = (sitemap?.urls || []).filter(u => PRODUCT_PATH.test(u)).length;
  out.push(C('catalog-discovery', 'content', 'Catalog is discoverable (sitemap or open catalog API)', shopifyOk || wooOk || prodUrls > 0 ? 'pass' : sitemap ? 'warn' : 'fail', 10,
    shopifyOk ? 'Shopify /products.json is open: agents can list the catalog directly.' : wooOk ? 'WooCommerce Store API is open.' :
      sitemap ? `Sitemap lists ${urlCount} URLs (${prodUrls} look like ${siteType === 'restaurant' ? 'menu' : 'product'} pages).` : 'No sitemap.xml and no open catalog endpoint found.',
    'Publish an XML sitemap that includes every product / menu page and reference it from robots.txt.'));

  const m = meta(home.body);
  out.push(C('metadata', 'content', 'Page title, description and canonical are set', m.title && m.description && m.canonical ? 'pass' : m.title ? 'warn' : 'fail', 4,
    `title: ${m.title ? 'yes' : 'no'}, description: ${m.description ? 'yes' : 'no'}, canonical: ${m.canonical ? 'yes' : 'no'}.`, 'Give each page a unique title, meta description and canonical URL.'));

  // ---- ACTION ----
  const body = home.body + (ctx.sample?.body || '');
  const cartForm = /<form[^>]+(action=["'][^"']*(cart|basket|checkout|order)[^"']*["'])/i.test(body) || /add[-_ ]to[-_ ](cart|basket|bag)|הוסף לסל|הוספה לסל|הזמן עכשיו|order[-_ ]now|order online/i.test(body);
  const platform = (body.match(ORDER_PLATFORMS) || [])[1];
  out.push(C('order-path', 'action', siteType === 'restaurant' ? 'An ordering / booking path is present' : 'Add-to-cart path is present in the HTML', cartForm || platform ? 'pass' : 'warn', 10,
    platform ? `Ordering handled via ${platform}.` : cartForm ? 'Cart / order controls found in the page HTML.' : 'No cart, order or booking controls found in the HTML.',
    'Use real <form>/<button> elements (not click-handler <div>s) for add-to-cart and checkout so agents can operate them.'));

  const loginWall = baselineGood && rawText.length < 600 && /(log ?in|sign ?in|sign up|enter your phone|otp|התחבר)/i.test(rawText);
  out.push(C('no-login-wall', 'action', 'Browsing and prices do not require login', loginWall ? 'fail' : 'pass', 6, loginWall ? 'The page is mostly a login / sign-up prompt.' : 'No login wall on the home page.', 'Let guests browse prices and build a cart before asking for an account or phone verification.'));

  const unlabeled = (body.match(/<button\b(?![^>]*aria-label)[^>]*>\s*(<[^>]+>\s*)*<\/button>/gi) || []).length;
  const buttons = (body.match(/<button\b/gi) || []).length;
  out.push(C('a11y-labels', 'action', 'Buttons and controls have text labels', buttons && unlabeled / buttons > 0.3 ? 'warn' : 'pass', 4, buttons ? `${unlabeled} of ${buttons} buttons have no text or aria-label.` : 'No buttons in the static HTML.', 'Give every button visible text or an aria-label. Agents that drive a browser read the accessibility tree.'));

  const protoHits = [];
  if (isText(ctx.llms)) protoHits.push('llms.txt');
  if (jsonOk(ctx.wkMcp)) protoHits.push('MCP manifest');
  if (jsonOk(ctx.wkAi)) protoHits.push('ai-plugin.json');
  if (jsonOk(ctx.wkNlweb)) protoHits.push('NLWeb');
  out.push(C('agent-protocols', 'action', 'Agent-facing entry points (llms.txt, MCP, NLWeb)', protoHits.length ? 'pass' : 'info', 4, protoHits.length ? `Found: ${protoHits.join(', ')}.` : 'None found. Optional today, but they make you easier to use than competitors.', 'Add /llms.txt describing your catalog and how to order; consider an MCP or NLWeb endpoint.'));

  return out;
}
