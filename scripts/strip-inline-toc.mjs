#!/usr/bin/env node

/**
 * Strip inline "TABLE OF CONTENTS" blocks from migrated .mdoc files.
 *
 * Removes the TOC header line, the following list of anchor links,
 * and any stray empty Google Docs links — wherever they appear in the file.
 */

import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DOCS_DIR = join(__dirname, '..', 'content', 'docs');

// Matches the TOC header in EN, HE, RU (flexible asterisks, optional trailing link)
const TOC_HEADER_RE = /^\*{2,4}(TABLE OF CONTENTS|תוכן עניינים|СОДЕРЖАНИЕ|Содержание)\*{2,4}/i;

// Matches a TOC list item: -   [Text](#anchor) or bare [Text](#anchor)
const TOC_LINK_RE = /^(-\s+)?\[.+\]\(#.+\)$/;

// Matches stray empty Google Docs links
const GDOCS_EMPTY_LINK_RE = /^\[\]\(https:\/\/docs\.google\.com\//;

let filesUpdated = 0;
let totalFiles = 0;

const docSlugs = readdirSync(DOCS_DIR);

for (const slug of docSlugs) {
  const slugDir = join(DOCS_DIR, slug);
  if (!statSync(slugDir).isDirectory()) continue;

  const files = readdirSync(slugDir).filter(f => f.endsWith('.mdoc'));
  for (const file of files) {
    const filePath = join(slugDir, file);
    totalFiles++;
    const content = readFileSync(filePath, 'utf-8');
    const lines = content.split('\n');

    const newLines = [];
    let inTocBlock = false;
    let changed = false;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];

      // Detect TOC header
      if (TOC_HEADER_RE.test(line.trim())) {
        inTocBlock = true;
        changed = true;
        continue; // skip this line
      }

      // Inside TOC block: skip blank lines, TOC links, empty Google Docs links
      if (inTocBlock) {
        if (line.trim() === '') continue; // skip blank lines in TOC block
        if (TOC_LINK_RE.test(line.trim())) continue; // skip TOC link items
        if (GDOCS_EMPTY_LINK_RE.test(line.trim())) continue; // skip stray gdocs links
        // Not a TOC line anymore — end the block
        inTocBlock = false;
      }

      // Also strip standalone stray empty Google Docs links (outside TOC blocks)
      if (GDOCS_EMPTY_LINK_RE.test(line.trim())) {
        changed = true;
        continue;
      }

      newLines.push(line);
    }

    if (changed) {
      // Clean up: collapse 3+ consecutive blank lines to 2
      let result = newLines.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
      writeFileSync(filePath, result);
      filesUpdated++;
    }
  }
}

console.log(`Scanned ${totalFiles} .mdoc files, updated ${filesUpdated}`);
