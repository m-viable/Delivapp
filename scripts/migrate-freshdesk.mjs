#!/usr/bin/env node

/**
 * One-time migration script: Freshdesk KB → Keystatic docs
 *
 * Reads 3 Freshdesk JSON exports (EN/HE/RU), converts HTML to Markdoc,
 * and writes Keystatic-compatible files to content/docs/{slug}/.
 *
 * Usage:  node scripts/migrate-freshdesk.mjs
 */

import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import TurndownService from 'turndown';
import { gfm } from 'turndown-plugin-gfm';

const __dirname = dirname(fileURLToPath(import.meta.url));

// ---------------------------------------------------------------------------
// Paths
// ---------------------------------------------------------------------------
const KB_DIR = '/Users/parshim/DelivApp/Knowledge Base';
const OUTPUT_DIR = join(__dirname, '..', 'content', 'docs');

const EN_FILE = join(KB_DIR, 'freshdesk-articles-export.json');
const HE_FILE = join(KB_DIR, 'freshdesk-articles-export-hebrew.json');
const RU_FILE = join(KB_DIR, 'freshdesk-articles-export-russian.json');

// ---------------------------------------------------------------------------
// Category mapping — covers all three languages
// ---------------------------------------------------------------------------
const CATEGORY_MAP = {
  // English
  'Delivery Management': 'orders-delivery',
  'System Administration': 'getting-started',
  'Online Ordering/Marketplace': 'online-ordering',
  'Customer Loyalty Management': 'marketing-loyalty',
  'Payments Management': 'payments-pricing',
  'Integrations & API': 'integrations',
  'Guide for Merchants': 'merchants',
  'Quarterly updates': 'product-updates',
  // Hebrew
  'פורטל ניהול לוגיסטי': 'orders-delivery',
  'אינטגרציות': 'integrations',
  'פורטל ניהול של מרקטפלייס': 'online-ordering',
  'מדריך לסוחרים': 'merchants',
  'ניהול תשלומים': 'payments-pricing',
  'ניהול נאמנות לקוחות': 'marketing-loyalty',
  'עדכון הרבעוני של המוצר': 'product-updates',
  // Russian
  'Управление доставкой': 'orders-delivery',
  'Системное администрирование': 'getting-started',
  'Онлайн-заказ/маркетплейс': 'online-ordering',
  'Управление программой лояльности': 'marketing-loyalty',
  'Управление программой лояльности клиентов': 'marketing-loyalty',
  'Управление оплатой': 'payments-pricing',
  'Интеграции и API': 'integrations',
  'Руководство для продавцов': 'merchants',
  // Skip
  Archive: null,
  Test: null,
};

// ---------------------------------------------------------------------------
// Slug generation
// ---------------------------------------------------------------------------
function slugify(title) {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/[\s]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

// ---------------------------------------------------------------------------
// HTML → Markdown conversion
// ---------------------------------------------------------------------------
function createTurndownService() {
  const td = new TurndownService({
    headingStyle: 'atx',
    hr: '---',
    bulletListMarker: '-',
    codeBlockStyle: 'fenced',
    emDelimiter: '*',
    strongDelimiter: '**',
  });

  td.use(gfm);

  // Handle image-wrapping spans (Freshdesk wraps images in styled spans)
  td.addRule('wrappedImages', {
    filter(node) {
      return (
        node.nodeName === 'SPAN' &&
        node.children.length === 1 &&
        node.children[0].nodeName === 'IMG'
      );
    },
    replacement(_content, node) {
      const img = node.children[0];
      const src = img.getAttribute('src') || '';
      const alt = img.getAttribute('alt') || '';
      return `\n\n![${alt}](${src})\n\n`;
    },
  });

  // Handle YouTube iframes
  td.addRule('youtubeIframe', {
    filter(node) {
      return (
        node.nodeName === 'IFRAME' &&
        (node.getAttribute('src') || '').includes('youtube.com')
      );
    },
    replacement(_content, node) {
      const src = node.getAttribute('src') || '';
      const watchUrl = src
        .replace('/embed/', '/watch?v=')
        .replace(/[?&]wmode=opaque/, '');
      return `\n\n[Watch video](${watchUrl})\n\n`;
    },
  });

  // Remove empty spans that are just style wrappers
  td.addRule('stripStyledSpans', {
    filter(node) {
      if (node.nodeName !== 'SPAN') return false;
      // Keep spans that contain images
      if (node.querySelector && node.querySelector('img')) return false;
      return true;
    },
    replacement(content) {
      return content;
    },
  });

  return td;
}

function convertHtmlToMarkdown(html) {
  if (!html || html.trim() === '') return '';

  const td = createTurndownService();

  // Pre-processing: convert bold-via-inline-style to <strong>
  let cleanHtml = html
    // font-weight: 700 or font-weight: bold → <strong>
    .replace(
      /<span([^>]*?)style="([^"]*?)font-weight:\s*(700|bold)\b([^"]*?)"([^>]*?)>([\s\S]*?)<\/span>/gi,
      '<strong>$6</strong>'
    )
    // font-weight: 400 or font-weight: normal → just unwrap
    .replace(
      /<span([^>]*?)style="([^"]*?)font-weight:\s*(400|normal)\b([^"]*?)"([^>]*?)>([\s\S]*?)<\/span>/gi,
      '$6'
    )
    // Strip all remaining style/dir/class/data-* attributes
    .replace(/\s*style="[^"]*"/gi, '')
    .replace(/\s*dir="[^"]*"/gi, '')
    .replace(/\s*class="[^"]*"/gi, '')
    .replace(/\s*data-[a-z-]+="[^"]*"/gi, '')
    // Clean empty paragraphs with only <br>
    .replace(/<p>\s*<br\s*\/?>\s*<\/p>/gi, '')
    // Replace &nbsp; with space
    .replace(/&nbsp;/g, ' ');

  let markdown = td.turndown(cleanHtml);

  // Post-processing
  markdown = markdown
    // Collapse 3+ blank lines to 2
    .replace(/\n{4,}/g, '\n\n\n')
    // Trim trailing whitespace per line
    .split('\n')
    .map((line) => line.trimEnd())
    .join('\n')
    .trim();

  return markdown;
}

// ---------------------------------------------------------------------------
// YAML serialization (simple, matching Keystatic's format)
// ---------------------------------------------------------------------------
function yamlValue(val) {
  if (val === '') return "''";
  if (val === true) return 'true';
  if (val === false) return 'false';
  if (typeof val === 'number') return String(val);
  // Check if needs quoting
  if (/[:#{}[\],&*?|>!%@`]/.test(val) || /^\s|\s$/.test(val) || /^['"]/.test(val)) {
    // Use single-quoted YAML style, escape single quotes by doubling
    return "'" + val.replace(/'/g, "''") + "'";
  }
  return val;
}

function serializeYaml(obj) {
  const lines = [];
  for (const [key, val] of Object.entries(obj)) {
    if (Array.isArray(val)) {
      if (val.length === 0) {
        lines.push(`${key}: []`);
      } else {
        lines.push(`${key}:`);
        for (const item of val) {
          lines.push(`  - ${yamlValue(item)}`);
        }
      }
    } else {
      lines.push(`${key}: ${yamlValue(val)}`);
    }
  }
  return lines.join('\n') + '\n';
}

// ---------------------------------------------------------------------------
// Main migration
// ---------------------------------------------------------------------------
function main() {
  console.log('Loading Freshdesk exports...');
  const enData = JSON.parse(readFileSync(EN_FILE, 'utf-8'));
  const heData = JSON.parse(readFileSync(HE_FILE, 'utf-8'));
  const ruData = JSON.parse(readFileSync(RU_FILE, 'utf-8'));

  // Build lookup maps by article ID
  const heMap = new Map(heData.articles.map((a) => [a.id, a]));
  const ruMap = new Map(ruData.articles.map((a) => [a.id, a]));

  // Filter: published + non-Archive/Test
  const articlesToMigrate = enData.articles.filter((a) => {
    if (a.status !== 2) return false;
    const mapped = CATEGORY_MAP[a.categoryName];
    return mapped !== null && mapped !== undefined;
  });

  console.log(
    `Found ${articlesToMigrate.length} published, non-Archive/Test articles to migrate`
  );

  // Track stats
  const sortOrderCounters = {};
  const categoryStats = {};
  let countHe = 0;
  let countRu = 0;
  let countEnOnly = 0;
  const slugsSeen = new Set();

  // Ensure output directory
  mkdirSync(OUTPUT_DIR, { recursive: true });

  for (const enArticle of articlesToMigrate) {
    const category = CATEGORY_MAP[enArticle.categoryName];
    let slug = slugify(enArticle.title);

    // Handle potential slug collisions
    if (slugsSeen.has(slug)) {
      slug = `${slug}-${enArticle.id}`;
    }
    slugsSeen.add(slug);

    // Look up translations
    const heArticle = heMap.get(enArticle.id);
    const ruArticle = ruMap.get(enArticle.id);

    // Check if translations are in non-Archive categories
    const heUsable =
      heArticle &&
      CATEGORY_MAP[heArticle.categoryName] !== null &&
      CATEGORY_MAP[heArticle.categoryName] !== undefined;
    const ruUsable =
      ruArticle &&
      CATEGORY_MAP[ruArticle.categoryName] !== null &&
      CATEGORY_MAP[ruArticle.categoryName] !== undefined;

    // Sort order within category
    if (!(category in sortOrderCounters)) sortOrderCounters[category] = 0;
    const sortOrder = sortOrderCounters[category]++;

    // Category stats
    categoryStats[category] = (categoryStats[category] || 0) + 1;

    // Build index.yaml
    const lastUpdated = enArticle.updated_at
      ? enArticle.updated_at.split('T')[0]
      : '';

    const indexData = {
      slug,
      category,
      subcategory: enArticle.folderName || '',
      sortOrder,
      draft: false,
      tags: enArticle.tags || [],
      lastUpdated,
      relatedSlugs: [],
      title_he: heUsable ? heArticle.title : '',
      title_en: enArticle.title,
      title_ru: ruUsable ? ruArticle.title : '',
      description_he: '',
      description_en: '',
      description_ru: '',
    };

    // Create directory
    const dir = join(OUTPUT_DIR, slug);
    mkdirSync(dir, { recursive: true });

    // Write index.yaml
    writeFileSync(join(dir, 'index.yaml'), serializeYaml(indexData));

    // Write content_en.mdoc
    const enMarkdown = convertHtmlToMarkdown(enArticle.description);
    writeFileSync(join(dir, 'content_en.mdoc'), enMarkdown + '\n');

    // Write content_he.mdoc if translation exists
    if (heUsable) {
      const heMarkdown = convertHtmlToMarkdown(heArticle.description);
      writeFileSync(join(dir, 'content_he.mdoc'), heMarkdown + '\n');
      countHe++;
    }

    // Write content_ru.mdoc if translation exists
    if (ruUsable) {
      const ruMarkdown = convertHtmlToMarkdown(ruArticle.description);
      writeFileSync(join(dir, 'content_ru.mdoc'), ruMarkdown + '\n');
      countRu++;
    }

    if (!heUsable && !ruUsable) countEnOnly++;
  }

  // Summary report
  console.log('\n=== Migration Summary ===');
  console.log(`Total articles migrated: ${articlesToMigrate.length}`);
  console.log(
    `Skipped (Archive/Test): ${enData.articles.filter((a) => ['Archive', 'Test'].includes(a.categoryName)).length}`
  );
  console.log(
    `Skipped (draft/unpublished): ${enData.articles.filter((a) => a.status !== 2).length}`
  );
  console.log(`With HE translation: ${countHe}`);
  console.log(`With RU translation: ${countRu}`);
  console.log(`EN only: ${countEnOnly}`);
  console.log('\nBy category:');
  for (const [cat, count] of Object.entries(categoryStats).sort(
    (a, b) => b[1] - a[1]
  )) {
    console.log(`  ${cat}: ${count}`);
  }
  console.log(`\nOutput: ${OUTPUT_DIR}`);
}

main();
