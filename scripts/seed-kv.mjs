#!/usr/bin/env node
/**
 * Print the exact wrangler command that seeds the LITTLE_MAKERS_DATA KV
 * namespace from data/seed.json. This script only prints the command — it
 * does not run it, and it does not touch KV.
 *
 * Run the printed command once (after `wrangler secret put ADMIN_KEY`, or
 * before it — order does not matter). The worker also seeds KV itself on
 * the first GET /api/data if KV is empty, so this is a belt-and-braces step
 * that makes the data visible in the dashboard immediately.
 */
const command =
  'wrangler kv key put "lm-data-v1" --binding LITTLE_MAKERS_DATA --path data/seed.json';

console.log("Seed the admin data into Cloudflare KV with:");
console.log();
console.log("  " + command);
console.log();
console.log("Notes:");
console.log("  - Run it from the repo root (where wrangler.jsonc lives).");
console.log("  - It writes the whole dataset (59 articles, 10 pins, 5 categories)");
console.log('    to key "lm-data-v1" in the LITTLE_MAKERS_DATA namespace.');
console.log("  - It overwrites whatever is already under that key, so only run");
console.log("    it on a fresh namespace or when you mean to reset the data.");
console.log("  - The admin key is separate — set it with:");
console.log("      wrangler secret put ADMIN_KEY");
