#!/usr/bin/env node

/**
 * Migrate Freshdesk S3 images to Cloudinary and update .mdoc files.
 *
 * Usage:
 *   node scripts/migrate-images-to-cloudinary.mjs <API_KEY> <API_SECRET> [CLOUD_NAME]
 *
 * Example:
 *   node scripts/migrate-images-to-cloudinary.mjs 812838838415733 trSgpfJ0nEijXPFiiM7jxf2r2t8 delivapp
 */

import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const __dirname = dirname(fileURLToPath(import.meta.url));

// Parse CLI args
const API_KEY = process.argv[2];
const API_SECRET = process.argv[3];
const CLOUD_NAME = process.argv[4] || 'delivapp';

if (!API_KEY || !API_SECRET) {
  console.error('Usage: node scripts/migrate-images-to-cloudinary.mjs <API_KEY> <API_SECRET> [CLOUD_NAME]');
  process.exit(1);
}

const DOCS_DIR = join(__dirname, '..', 'content', 'docs');
const UPLOAD_URL = `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`;

// Regex to find Freshdesk S3 image URLs in markdown
const FRESHDESK_IMG_RE = /https:\/\/s3\.amazonaws\.com\/cdn\.freshdesk\.com\/data\/helpdesk\/attachments\/production\/\d+\/original\/[^)\s"]+/g;

// ---------------------------------------------------------------------------
// Cloudinary signed upload via fetch (no SDK needed)
// ---------------------------------------------------------------------------
async function uploadToCloudinary(imageUrl, publicId) {
  const timestamp = Math.floor(Date.now() / 1000);
  const folder = 'docs';

  // Build signature string
  const signatureStr = `folder=${folder}&public_id=${publicId}&timestamp=${timestamp}${API_SECRET}`;
  const signature = createHash('sha1').update(signatureStr).digest('hex');

  const formData = new URLSearchParams();
  formData.append('file', imageUrl);
  formData.append('public_id', publicId);
  formData.append('folder', folder);
  formData.append('timestamp', String(timestamp));
  formData.append('api_key', API_KEY);
  formData.append('signature', signature);

  const resp = await fetch(UPLOAD_URL, {
    method: 'POST',
    body: formData,
  });

  if (!resp.ok) {
    const err = await resp.text();
    throw new Error(`Upload failed (${resp.status}): ${err}`);
  }

  const data = await resp.json();
  return data.secure_url;
}

// Generate a short deterministic public ID from the Freshdesk URL
function publicIdFromUrl(url) {
  // Extract the attachment ID and filename
  const match = url.match(/\/production\/(\d+)\/original\/([^?]+)/);
  if (match) {
    const attachmentId = match[1];
    const filename = match[2].replace(/\.[^.]+$/, '').replace(/[^a-zA-Z0-9_-]/g, '_');
    return `fd-${attachmentId}-${filename}`.substring(0, 120);
  }
  // Fallback: hash the URL
  const hash = createHash('md5').update(url).digest('hex').substring(0, 12);
  return `fd-${hash}`;
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
async function main() {
  // 1. Collect all unique Freshdesk URLs from all .mdoc files
  console.log('Scanning .mdoc files for Freshdesk image URLs...');

  const allFiles = [];
  const docSlugs = readdirSync(DOCS_DIR);

  for (const slug of docSlugs) {
    const slugDir = join(DOCS_DIR, slug);
    if (!statSync(slugDir).isDirectory()) continue;

    const files = readdirSync(slugDir).filter(f => f.endsWith('.mdoc'));
    for (const file of files) {
      allFiles.push(join(slugDir, file));
    }
  }

  // Collect unique URLs
  const urlSet = new Set();
  for (const filePath of allFiles) {
    const content = readFileSync(filePath, 'utf-8');
    const matches = content.match(FRESHDESK_IMG_RE);
    if (matches) {
      for (const url of matches) urlSet.add(url);
    }
  }

  const uniqueUrls = [...urlSet];
  console.log(`Found ${uniqueUrls.length} unique Freshdesk images across ${allFiles.length} .mdoc files`);
  console.log('Starting upload to Cloudinary (5 at a time)...');

  // 2. Upload each to Cloudinary (with concurrency limit)
  const urlMapping = new Map(); // freshdesk URL -> cloudinary URL
  let uploaded = 0;
  let failed = 0;
  const CONCURRENCY = 5;

  for (let i = 0; i < uniqueUrls.length; i += CONCURRENCY) {
    const batch = uniqueUrls.slice(i, i + CONCURRENCY);
    await Promise.allSettled(
      batch.map(async (url) => {
        const publicId = publicIdFromUrl(url);
        try {
          const cloudinaryUrl = await uploadToCloudinary(url, publicId);
          urlMapping.set(url, cloudinaryUrl);
          uploaded++;
        } catch (err) {
          console.error(`  FAIL: ${url.substring(0, 80)}... — ${err.message}`);
          failed++;
        }
      })
    );

    // Progress every 25 images
    const done = Math.min(i + CONCURRENCY, uniqueUrls.length);
    if (done % 25 < CONCURRENCY || done === uniqueUrls.length) {
      console.log(`  Progress: ${uploaded} uploaded, ${failed} failed / ${uniqueUrls.length} total`);
    }
  }

  // 3. Replace URLs in all .mdoc files
  console.log('Updating .mdoc files with Cloudinary URLs...');
  let filesUpdated = 0;
  let replacements = 0;

  for (const filePath of allFiles) {
    let content = readFileSync(filePath, 'utf-8');
    let changed = false;

    for (const [oldUrl, newUrl] of urlMapping) {
      if (content.includes(oldUrl)) {
        content = content.replaceAll(oldUrl, newUrl);
        changed = true;
        replacements++;
      }
    }

    if (changed) {
      writeFileSync(filePath, content);
      filesUpdated++;
    }
  }

  // Summary
  console.log('\n=== Image Migration Summary ===');
  console.log(`Unique images found: ${uniqueUrls.length}`);
  console.log(`Successfully uploaded: ${uploaded}`);
  console.log(`Failed: ${failed}`);
  console.log(`Files updated: ${filesUpdated}`);
  console.log(`URL replacements made: ${replacements}`);

  if (failed > 0) {
    console.log('\nNote: Failed images still point to Freshdesk S3. Re-run to retry.');
  }
}

main().catch(err => {
  console.error('Fatal error:', err);
  process.exit(1);
});
