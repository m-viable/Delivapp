/**
 * Sync local assets to Cloudinary.
 *
 * Reads credentials from .env.local (checks worktree, then main repo root).
 *
 * Usage:
 *   bin/sync_assets                          # sync all assets in assets/
 *   bin/sync_assets /absolute/path/to/file   # sync a single file
 *   bin/sync_assets /absolute/path/to/dir    # sync all files in a directory
 */

import { createHash } from "node:crypto";
import {
  existsSync,
  readFileSync,
  readdirSync,
  statSync,
} from "node:fs";
import { basename, extname, join, relative, resolve } from "node:path";

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const PROJECT_ROOT = resolve(__dirname, "..");
const ASSETS_DIR = join(PROJECT_ROOT, "assets");

// ---------------------------------------------------------------------------
// Load .env.local — checks local dir first, then ~/DelivApp/.env.local
// ---------------------------------------------------------------------------

function loadEnvLocal(): Record<string, string> {
  const candidates = [
    join(PROJECT_ROOT, ".env.local"),
    join(process.env.HOME!, "DelivApp", ".env.local"),
  ];

  for (const envPath of candidates) {
    if (!existsSync(envPath)) continue;
    const env: Record<string, string> = {};
    for (const line of readFileSync(envPath, "utf-8").split("\n")) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eqIdx = trimmed.indexOf("=");
      if (eqIdx === -1) continue;
      env[trimmed.slice(0, eqIdx).trim()] = trimmed.slice(eqIdx + 1).trim();
    }
    if (env.CLOUDINARY_API_KEY) {
      console.log(`  📄 Loaded credentials from ${envPath}`);
      return env;
    }
  }
  return {};
}

// ---------------------------------------------------------------------------
// Cloudinary upload (signed, no SDK needed)
// ---------------------------------------------------------------------------

interface UploadResult {
  file: string;
  publicId: string;
  url?: string;
  error?: string;
}

async function uploadToCloudinary(
  filePath: string,
  publicId: string,
  folder: string,
  cloudName: string,
  apiKey: string,
  apiSecret: string
): Promise<string> {
  const timestamp = Math.floor(Date.now() / 1000);

  const signatureStr = [
    `asset_folder=${folder}`,
    `overwrite=true`,
    `public_id=${publicId}`,
    `timestamp=${timestamp}`,
  ].join("&") + apiSecret;

  const signature = createHash("sha1").update(signatureStr).digest("hex");

  const fileBuffer = readFileSync(filePath);
  const ext = extname(filePath).slice(1) || "png";
  const mimeMap: Record<string, string> = {
    png: "image/png",
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    gif: "image/gif",
    svg: "image/svg+xml",
    webp: "image/webp",
    ico: "image/x-icon",
  };
  const mime = mimeMap[ext] || "application/octet-stream";
  const base64Data = `data:${mime};base64,${fileBuffer.toString("base64")}`;

  const uploadUrl = `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`;

  const formData = new URLSearchParams();
  formData.append("file", base64Data);
  formData.append("public_id", publicId);
  formData.append("asset_folder", folder);
  formData.append("overwrite", "true");
  formData.append("timestamp", String(timestamp));
  formData.append("api_key", apiKey);
  formData.append("signature", signature);

  const resp = await fetch(uploadUrl, { method: "POST", body: formData });

  if (!resp.ok) {
    const err = await resp.text();
    throw new Error(`Upload failed (${resp.status}): ${err}`);
  }

  const data = await resp.json();
  return data.secure_url;
}

// ---------------------------------------------------------------------------
// File discovery
// ---------------------------------------------------------------------------

function discoverFiles(dir: string): string[] {
  const files: string[] = [];
  if (!existsSync(dir)) return files;

  for (const entry of readdirSync(dir)) {
    if (entry.startsWith(".")) continue;
    const full = join(dir, entry);
    const stat = statSync(full);
    if (stat.isDirectory()) {
      files.push(...discoverFiles(full));
    } else {
      files.push(full);
    }
  }
  return files;
}

function cleanPublicId(filename: string): string {
  return basename(filename, extname(filename))
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, "_")
    .replace(/_+/g, "_")
    .replace(/^_|_$/, "");
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

async function main() {
  console.log("\n🖼️  Cloudinary Assets Sync");

  // Load credentials
  const env = loadEnvLocal();
  const cloudName =
    env.CLOUDINARY_CLOUD_NAME ||
    process.env.CLOUDINARY_CLOUD_NAME ||
    "delivapp";
  const apiKey = env.CLOUDINARY_API_KEY || process.env.CLOUDINARY_API_KEY;
  const apiSecret =
    env.CLOUDINARY_API_SECRET || process.env.CLOUDINARY_API_SECRET;

  if (!apiKey || !apiSecret) {
    console.error("\n❌ No Cloudinary credentials found.");
    console.error("   Set CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET in:");
    console.error(`   ${join(process.env.HOME!, "DelivApp", ".env.local")}`);
    process.exit(1);
  }

  console.log(`  ☁️  Cloud: ${cloudName}`);

  // Determine what to sync
  const target = process.argv[2];
  let filesToSync: string[] = [];
  let baseDir: string;

  if (target) {
    const resolved = resolve(target);
    if (!existsSync(resolved)) {
      console.error(`\n❌ Path not found: ${resolved}`);
      process.exit(1);
    }
    const stat = statSync(resolved);
    if (stat.isDirectory()) {
      baseDir = resolved;
      filesToSync = discoverFiles(resolved);
      console.log(`  📁 Directory: ${resolved}`);
    } else {
      baseDir = resolve(resolved, "..");
      filesToSync = [resolved];
      console.log(`  📄 Single file: ${resolved}`);
    }
  } else {
    baseDir = ASSETS_DIR;
    if (!existsSync(ASSETS_DIR)) {
      console.log(`\n📁 Assets directory not found: ${ASSETS_DIR}`);
      console.log("   Nothing to sync.");
      process.exit(0);
    }
    filesToSync = discoverFiles(ASSETS_DIR);
    console.log(`  📁 Assets directory: ${ASSETS_DIR}`);
  }

  if (filesToSync.length === 0) {
    console.log("\n  No files found to sync.");
    process.exit(0);
  }

  console.log(`\n  Found ${filesToSync.length} file(s) to upload:\n`);
  for (const f of filesToSync) {
    console.log(`    - ${relative(baseDir, f) || basename(f)}`);
  }

  // Upload
  console.log("\n============================================================");
  console.log("🚀 Starting sync");
  console.log("============================================================\n");

  const results: UploadResult[] = [];
  const CONCURRENCY = 5;

  for (let i = 0; i < filesToSync.length; i += CONCURRENCY) {
    const batch = filesToSync.slice(i, i + CONCURRENCY);
    await Promise.allSettled(
      batch.map(async (filePath) => {
        const rel = relative(baseDir, filePath);
        // Folder = parent directory relative to base (e.g., "logos")
        const parts = rel.split("/");
        const folder =
          parts.length > 1 ? parts.slice(0, -1).join("/") : basename(baseDir);
        const publicId = `${folder}/${cleanPublicId(basename(filePath))}`;

        console.log(`  📤 Uploading ${rel || basename(filePath)}...`);
        try {
          const url = await uploadToCloudinary(
            filePath,
            publicId,
            folder,
            cloudName,
            apiKey,
            apiSecret
          );
          results.push({ file: rel, publicId, url });
          console.log(`  ✅ ${publicId}`);
          console.log(`     ${url}\n`);
        } catch (err: unknown) {
          const msg = err instanceof Error ? err.message : String(err);
          results.push({ file: rel, publicId, error: msg });
          console.error(`  ❌ ${publicId}: ${msg}\n`);
        }
      })
    );
  }

  // Summary
  const succeeded = results.filter((r) => r.url);
  const failed = results.filter((r) => r.error);

  console.log("============================================================");
  console.log("📊 Upload Summary");
  console.log("============================================================");
  console.log(`  ✅ Successful: ${succeeded.length}`);
  console.log(`  ❌ Failed: ${failed.length}`);

  if (failed.length > 0) {
    console.log("\n  Failed uploads:");
    for (const f of failed) {
      console.log(`    - ${f.file}: ${f.error}`);
    }
    process.exit(1);
  }

  console.log("\n✨ All assets synced successfully!\n");
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
